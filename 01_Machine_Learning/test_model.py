import pandas as pd
import joblib

# Load the saved Decision Tree model
model = joblib.load("student_performance_model.pkl")

print("Model loaded successfully!")

# New fictional student data
new_student = pd.DataFrame([{
    "attendance_rate": 85,
    "study_hours": 4.0,
    "previous_score": 70,
    "assignments_completed": 8
}])

# Predict the student's academic result
prediction = model.predict(new_student)

print("Predicted Student Result:", prediction[0])