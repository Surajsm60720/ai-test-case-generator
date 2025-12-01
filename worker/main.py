import json
import os
import time
from kafka import KafkaConsumer
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from processor import process_job

KAFKA_BOOTSTRAP_SERVERS = os.getenv("KAFKA_BOOTSTRAP_SERVERS", "localhost:9092")
DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://user:password@localhost:5432/testcase_db")

# Database setup
engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def start_consumer():
    # Wait for Kafka to be ready
    time.sleep(10)
    
    consumer = KafkaConsumer(
        'job_queue',
        bootstrap_servers=KAFKA_BOOTSTRAP_SERVERS,
        auto_offset_reset='earliest',
        enable_auto_commit=True,
        group_id='ai-worker-group',
        value_deserializer=lambda x: json.loads(x.decode('utf-8'))
    )

    print("AI Worker started. Listening for jobs...")

    for message in consumer:
        job_data = message.value
        print(f"Received job: {job_data}")
        
        db = SessionLocal()
        try:
            process_job(db, job_data)
        except Exception as e:
            print(f"Error processing job: {e}")
        finally:
            db.close()

if __name__ == "__main__":
    start_consumer()
