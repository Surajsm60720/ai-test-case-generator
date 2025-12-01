import json

def generate_test_cases(text_content: str, image_paths: list = []):
    """
    Generate detailed UI component-based test cases.
    For image-based generation, analyzes UI components and creates structured test scenarios.
    """
    
    # Debug logging
    print(f"🔍 generate_test_cases called with:")
    print(f"   text_content: {text_content[:100]}...")
    print(f"   image_paths: {image_paths}")
    print(f"   image_paths type: {type(image_paths)}")
    print(f"   image_paths length: {len(image_paths) if image_paths else 0}")
    
    # If images are provided, generate UI component-based test cases
    if image_paths and len(image_paths) > 0:
        print(f"✅ Using UI component-based generation!")
        return generate_ui_component_test_cases(text_content, image_paths)
    
    print(f"⚠️ Falling back to document-based generation")
    # For document-based generation, use traditional approach
    return generate_document_test_cases(text_content)


def generate_ui_component_test_cases(text_content: str, image_paths: list):
    """
    Generate structured test cases by analyzing UI components from screenshots.
    Each field shows: Field Name - type - Required/Optional
    With scenarios in tabular format: scenario | Input | Expected Result
    """
    
    # TODO: Integrate actual LLM with vision capabilities
    
    mock_ui_test_cases = [
        {
            "test_id": "TC001",
            "description": "From - dropdown/input - Required",
            "preconditions": "User is on the booking page",
            "steps": [
                {
                    "scenario": "select from dropdown",
                    "input": "dropdownInput",
                    "expected_output": "option is selected"
                },
                {
                    "scenario": "enter text",
                    "input": "typeTextInFromField",
                    "expected_output": "text is entered"
                },
                {
                    "scenario": "empty field",
                    "input": "[Empty]",
                    "expected_output": "field is not empty and still focused for user input"
                },
                {
                    "scenario": "invalid input",
                    "input": "not_a_location",
                    "expected_output": "validation error message displayed"
                }
            ],
            "expected_output": "From field functions correctly with validation"
        },
        {
            "test_id": "TC002",
            "description": "To - dropdown/input - Required",
            "preconditions": "User is on the booking page",
            "steps": [
                {
                    "scenario": "select from dropdown",
                    "input": "dropdownInput",
                    "expected_output": "option is selected"
                },
                {
                    "scenario": "enter text",
                    "input": "typeTextInToField",
                    "expected_output": "text is entered"
                },
                {
                    "scenario": "empty field",
                    "input": "[Empty]",
                    "expected_output": "field is not empty and still focused for user input"
                },
                {
                    "scenario": "invalid input",
                    "input": "not_a_location",
                    "expected_output": "validation error message displayed"
                }
            ],
            "expected_output": "To field functions correctly with validation"
        },
        {
            "test_id": "TC003",
            "description": "Date of Journey - dropdown - Required",
            "preconditions": "User is on the booking page",
            "steps": [
                {
                    "scenario": "select date",
                    "input": "selectDateOrOption",
                    "expected_output": "date is selected"
                },
                {
                    "scenario": "empty field",
                    "input": "[Empty]",
                    "expected_output": "field has a default value or shows no date yet"
                },
                {
                    "scenario": "invalid date format",
                    "input": "Today",
                    "expected_output": "validation error message displayed"
                }
            ],
            "expected_output": "Date picker functions correctly with validation"
        },
        {
            "test_id": "TC004",
            "description": "Search buses - button - Required",
            "preconditions": "User has filled required fields",
            "steps": [
                {
                    "scenario": "click the button",
                    "input": "[Empty]",
                    "expected_output": "search action initiates and may require input validation"
                }
            ],
            "expected_output": "Search button triggers action correctly"
        },
        {
            "test_id": "TC005",
            "description": "Booking for women - toggle - Optional",
            "preconditions": "User is on the booking page",
            "steps": [
                {
                    "scenario": "toggle on",
                    "input": "toggleOn",
                    "expected_output": "toggle is on"
                },
                {
                    "scenario": "toggle off",
                    "input": "toggleOff",
                    "expected_output": "toggle is off"
                }
            ],
            "expected_output": "Toggle functions correctly"
        }
    ]
    
    return mock_ui_test_cases


def generate_document_test_cases(text_content: str):
    """
    Generate traditional test cases from document/text content.
    """
    
    # TODO: Integrate actual LLM for document analysis
    
    mock_doc_test_cases = [
        {
            "test_id": "TC001",
            "description": f"Verify functionality - {text_content[:50]}...",
            "preconditions": "System is accessible and user has necessary permissions",
            "steps": [
                "Navigate to the relevant page",
                "Perform the required action",
                "Verify the result"
            ],
            "expected_output": f"Action completes successfully as described in: {text_content[:100]}"
        }
    ]
    
    return mock_doc_test_cases
