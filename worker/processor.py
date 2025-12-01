from sqlalchemy.orm import Session
from models import Job, TestCase
from llm import generate_test_cases
from storage import download_file_from_minio
import os
import json

def process_job(db: Session, job_data: dict):
    job_id = job_data['job_id']
    file_path = job_data['file_path']
    
    job = db.query(Job).filter(Job.id == job_id).first()
    if not job:
        print(f"Job {job_id} not found in DB")
        return

    # Update status to PROCESSING
    job.status = "PROCESSING"
    db.commit()

    try:
        # Download file
        local_file_path = f"/tmp/{file_path.split('/')[-1]}"
        download_file_from_minio(file_path, local_file_path)
        
        # Extract text (simplified for now)
        with open(local_file_path, 'rb') as f:
            content = f.read().decode('utf-8', errors='ignore') # TODO: Use proper parsers

        # Call LLM
        test_cases_json = generate_test_cases(content)
        
        # Save results
        for tc in test_cases_json:
            test_case = TestCase(
                job_id=job.id,
                test_id=tc.get('test_id'),
                description=tc.get('description'),
                preconditions=tc.get('preconditions'),
                steps=tc.get('steps'),
                expected_output=tc.get('expected_output')
            )
            db.add(test_case)
        
        job.status = "COMPLETED"
        db.commit()
        print(f"Job {job_id} completed successfully")

    except Exception as e:
        print(f"Job {job_id} failed: {e}")
        job.status = "FAILED"
        db.commit()
