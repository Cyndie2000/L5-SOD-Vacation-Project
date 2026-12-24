import pandas as pd
import random
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import accuracy_score
from sklearn.metrics import confusion_matrix
from sklearn.metrics import classification_report
import matplotlib.pyplot as plt
from sklearn.tree import plot_tree
import joblib

# this is to make random results reproducible
random.seed(42)

# create an empty list for student's records
records = []

# generate 150 fictional students
for i in range(1, 151):

    student_id = f"ST{i:03d}"

    attendance_rate = random.randint(40, 100)

    study_hours = round(random.uniform(0.5, 6), 1)

    previous_score = random.randint(25, 95)

    assignments_completed = random.randint(0, 10)

    performance_score = (
        previous_score * 0.40
        + attendance_rate * 0.25
        +(study_hours / 6 * 100) * 0.15
        +(assignments_completed / 10 * 100) * 0.20
    )

    # add a little random variation
    performance_score += random.uniform(-8, 8)

    # determine the student's result
    if performance_score >= 50:
        result = "Pass"
    else:
        result = "Fail"

    records.append({
        "student_id": student_id,
        "attendance_rate": attendance_rate,
        "study_hours": study_hours,
        "previous_score": previous_score,
        "assignments_completed": assignments_completed,
        "result": result
    })

# convert the records into a DataFrame
df = pd.DataFrame(records)

# save the dataset as a CSV file
df.to_csv("students.csv", index=False)

# display the first five records
print(df.head())

# display dataset information
print("\nDateset information:")
print(df.info())

# display the number of pass and fail results
print("\nStudent results:")
print(df["result"].value_counts())

print("\nDataset created successfully!")

# Explore the dataset
print("\nDataset shape:")
print(df.shape)

print("\nStatistical summary:")
print(df.describe())

print("\nMissing values:")
print(df.isnull().sum())

print("\nDuplicate records:")
print(df.duplicated().sum())

# Additional data quality checks
print("\nChecking missing values:")
print(df.isnull().sum())

print("\nChecking duplicate rows:")
print(df.duplicated().sum())

print("\nChecking duplicate student IDs:")
print(df["student_id"].duplicated().sum())

# Data validation
print("\nChecking attendance values:")
print(df["attendance_rate"].between(0, 100).all())

print("\nChecking study hours:")
print(df["study_hours"].between(0.5, 6).all())

print("\nChecking previous scores:")
print(df["previous_score"].between(25, 95).all())

print("\nChecking assignments:")
print(df["assignments_completed"].between(0, 10).all())

print("\nChecking result categories:")
print(df["result"].isin(["Pass", "Fail"]).all())

# Separate input features and target variable
X = df[
    [
        "attendance_rate",
        "study_hours",
        "previous_score",
        "assignments_completed"
    ]
]

y = df["result"]

# Display the features and target
print("\nInput features (X):")
print(X.head())

print("\nTarget variable (y):")
print(y.head())

print("\nFeature shape:")
print(X.shape)

print("\nTarget shape:")
print(y.shape)

# Split the dataset into training and testing sets
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y
)

print("\nTraining and testing data:")
print("X_train:", X_train.shape)
print("X_test:", X_test.shape)
print("y_train:", y_train.shape)
print("y_test:", y_test.shape)

# Create the Decision Tree model
model = DecisionTreeClassifier(random_state=42)

# Train the Decision Tree model
model.fit(X_train, y_train)

print("\nModel training completed successfully!")

# Make predictions using the testing data
predictions = model.predict(X_test)

print("\nPredicted student results:")
print(predictions)

# Compare actual and predicted results
comparison = pd.DataFrame({
    "Actual Result": y_test.values,
    "Predicted Result": predictions
})

print("\nActual vs Predicted Results:")
print(comparison)

# Evaluate model accuracy
accuracy = accuracy_score(y_test, predictions)

print("\nModel Accuracy:")
print(f"{accuracy * 100:.2f}%")

# Generate confusion matrix
cm = confusion_matrix(y_test, predictions, labels=["Fail", "Pass"])

print("\nConfusion Matrix:")
print(cm)

# Generate classification report
report = classification_report(y_test, predictions)

print("\nClassification Report:")
print(report)

# Visualize the Decision Tree
plt.figure(figsize=(20, 10))

plot_tree(
    model,
    feature_names=X.columns,
    class_names=model.classes_,
    filled=True,
    rounded=True,
    max_depth=3,
    fontsize=8
)

plt.title("Student Academic Performance Prediction - Decision Tree")
plt.tight_layout()
plt.show()

# Check Decision Tree complexity

print("\nDecision Tree Information:")
print("Tree depth:", model.get_depth())
print("Number of leaves:", model.get_n_leaves())

# Compare training and testing accuracy
train_predictions = model.predict(X_train)

train_accuracy = accuracy_score(y_train, train_predictions)
test_accuracy = accuracy_score(y_test, predictions)

print("\nTraining Accuracy:", train_accuracy * 100, "%")
print("Testing Accuracy:", test_accuracy * 100, "%")

# Create a simpler Decision Tree model
simple_model = DecisionTreeClassifier(
    max_depth=3,
    random_state=42
)

# Train the simpler model
simple_model.fit(X_train, y_train)

# Evaluate the simpler model
simple_train_predictions = simple_model.predict(X_train)
simple_test_predictions = simple_model.predict(X_test)

simple_train_accuracy = accuracy_score(
    y_train, simple_train_predictions
)

simple_test_accuracy = accuracy_score(
    y_test, simple_test_predictions
)

print("\nSimpler Decision Tree Results:")
print("Tree depth:", simple_model.get_depth())
print("Number of leaves:", simple_model.get_n_leaves())

print("Training Accuracy:", simple_train_accuracy * 100, "%")
print("Testing Accuracy:", simple_test_accuracy * 100, "%")

# Examine feature importance
importance = model.feature_importances_

print("\nFeature Importance:")

for feature, score in zip(X.columns, importance):
    print(f"{feature}: {score:.4f}")

# Visualize feature importance
plt.figure(figsize=(10, 6))

plt.bar(X.columns, importance)

plt.title("Feature Importance in Student Performance Prediction")
plt.xlabel("Student Features")
plt.ylabel("Importance Score")

plt.xticks(rotation=20)
plt.tight_layout()
plt.show()

# Save the trained model
joblib.dump(model, "student_performance_model.pkl")

print("Model saved successfully!")

# Load the saved model
loaded_model = joblib.load("student_performance_model.pkl")

# Create a new fictional student
new_student = pd.DataFrame([{
    "attendance_rate": 85,
    "study_hours": 4.0,
    "previous_score": 70,
    "assignments_completed": 8
}])

# Predict the student's result
prediction = loaded_model.predict(new_student)

print("Predicted Student Result:", prediction[0])