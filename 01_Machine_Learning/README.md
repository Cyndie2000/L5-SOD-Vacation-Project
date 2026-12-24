
# Student Academic Performance Prediction System

## 1. Project Overview

The Student Academic Performance Prediction System is a Machine Learning project that uses a Decision Tree Classification algorithm to predict whether a student is likely to Pass or Fail.

The model uses four input features:

- Attendance rate
- Study hours
- Previous academic score
- Assignments completed

The purpose of this project is to demonstrate how Machine Learning can analyse student data, identify patterns, and make predictions that could support academic performance monitoring.

This project uses a fictional dataset of 150 students created for educational purposes.


## 2. Tools and Technologies Used

The following tools and libraries were used to develop this project:

| Tool / Library | Purpose |
|---|---|
| Python | Main programming language |
| Pandas | Creating, organizing, and analysing the dataset |
| Scikit-learn | Training and evaluating the Machine Learning model |
| Joblib | Saving and loading the trained model |
| Matplotlib | Creating visualizations |
| Visual Studio Code | Writing and running Python code |
| GitHub | Version control and project storage |


## 3. Dataset Description

The dataset was created using Python and Pandas and contains 150 fictional student records.

Each record represents one student and contains six columns:

| Column | Description | Data Type |
|---|---|---|
| student_id | Unique identification for each student | String |
| attendance_rate | Percentage of school attendance | Integer |
| study_hours | Average daily study hours | Float |
| previous_score | Student's previous academic score | Integer |
| assignments_completed | Number of completed assignments | Integer |
| result | Final academic outcome (Pass or Fail) | String |

### Dataset Summary

- Total student records: 150
- Total columns: 6
- Students classified as Pass: 119
- Students classified as Fail: 31
- Missing values: 0
- Duplicate records: 0


## 4. Model Development

A Decision Tree Classifier from the Scikit-learn library was used to develop the prediction model.

### 4.1 Data Preparation

The dataset was separated into:

- Input features (X): attendance_rate, study_hours, previous_score, and assignments_completed.
- Target variable (y): result.

The dataset was divided into two parts:

- Training data: 80% (120 records).
- Testing data: 20% (30 records).

The train_test_split function was used to perform this division.

### 4.2 Model Training

The Decision Tree Classifier was trained using the training dataset.

The model learned patterns between the students' academic information and their Pass/Fail results.

### 4.3 Prediction

After training, the model used the testing dataset to predict student results.

The predictions were compared with the actual results to evaluate the model's performance.


## 5. Model Evaluation

The Decision Tree model was evaluated using accuracy, a confusion matrix, and a classification report.

### 5.1 Accuracy

The model achieved a testing accuracy of 93.33%.

This means that it correctly predicted 28 out of 30 student records in the testing dataset.

### 5.2 Confusion Matrix

The confusion matrix produced the following results:

| Actual / Predicted | Fail | Pass |
|---|---:|---:|
| Fail | 4 | 2 |
| Pass | 0 | 24 |

The model correctly classified 4 students as Fail and 24 students as Pass. It incorrectly classified 2 students who actually belonged to the Fail category as Pass.

### 5.3 Classification Report

| Class | Precision | Recall | F1-score |
|---|---:|---:|---:|
| Fail | 1.00 | 0.67 | 0.80 |
| Pass | 0.92 | 1.00 | 0.96 |

The results show that the model performed better at identifying students in the Pass category than those in the Fail category.


## 6. Model Comparison and Feature Importance

### 6.1 Model Comparison

Two Decision Tree models were tested to compare their performance.

| Measurement | Original Model | Simpler Model |
|---|---:|---:|
| Tree depth | 6 | 3 |
| Number of leaves | 15 | 5 |
| Training accuracy | 100% | 92.5% |
| Testing accuracy | 93.33% | 86.67% |

The original model achieved higher testing accuracy than the simpler model.

The simpler model had fewer branches and a smaller difference between training and testing accuracy.

### 6.2 Feature Importance

Feature importance was used to understand which input features contributed most to the Decision Tree's predictions.

| Feature | Importance Score |
|---|---:|
| Previous score | 0.3557 |
| Assignments completed | 0.3312 |
| Study hours | 0.1752 |
| Attendance rate | 0.1380 |

The results show that previous score was the most important feature, followed by assignments completed, study hours, and attendance rate.

These scores describe how the trained Decision Tree used the features. They do not establish cause and effect.


## 7. How to Run the Project

Follow these steps to run the Student Academic Performance Prediction System.

### Requirements

- Python installed on your computer.
- Visual Studio Code or another Python code editor.
- Required Python libraries.

### Step 1: Install the Required Libraries

Open the terminal and run:

```bash
pip install pandas scikit-learn matplotlib joblib
```

### Step 2: Generate the Dataset and Train the Model

Run:

```bash
python generate_dataset.py
```

This generates the student dataset, trains the Decision Tree model, evaluates its performance, and saves the trained model.

### Step 3: Test the Saved Model

Run:

```bash
python test_model.py
```

This loads the saved model and predicts the academic result of a new fictional student.


## 8. Project Limitations

Although the Student Academic Performance Prediction System successfully demonstrates Machine Learning classification, it has several limitations:

1. **Fictional Dataset:** The system uses artificially generated student records rather than real academic data.

2. **Limited Features:** The model uses only four input features and does not consider other factors that may influence academic performance.

3. **Prediction Accuracy:** The testing accuracy of 93.33% applies only to the generated dataset and the particular testing split used.

4. **Class Imbalance:** The dataset contains more Pass records than Fail records, which may influence model performance.

5. **Real-World Reliability:** The model has not been tested or validated using real student data and should not be used to make actual academic decisions.

### Conclusion

This project demonstrates how Python and Machine Learning can be used to create a student academic performance prediction system. Through dataset preparation, model training, evaluation, and prediction, the project provides practical experience with supervised learning and Decision Tree classification.
