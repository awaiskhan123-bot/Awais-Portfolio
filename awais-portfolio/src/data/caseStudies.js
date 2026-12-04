export const CASE_STUDIES = [
  {
    id: 'autoguard-ai',
    title: 'AutoGuard AI: Predictive Machinery & Fleet Failure Prevention',
    badge: 'Flagship ML Project',
    tagline: 'End-to-end industrial IoT telemetry analysis for proactive maintenance scheduling',
    problem: 'Industrial equipment and vehicular machinery suffer catastrophic breakdowns when minor sensor anomalies go undetected. Traditional scheduled maintenance either replaces functioning components too early (costly waste) or reacts after total breakdown has occurred (severe downtime).',
    dataset: 'Multi-variable sensor telemetry containing rotational speed (RPM), operating temperature, torque ratings, mechanical vibration frequency, and pressure metrics collected across thousands of operational hours.',
    approach: 'Supervised multi-class anomaly and failure classification. Rather than viewing sensor points in isolation, we engineered rolling window features (mean, peak-to-peak variance, rate of temperature change) to capture deteriorating mechanical trends.',
    modelArchitecture: 'Ensemble Random Forest Classifier with 150 decision trees, balanced class weights, Gini impurity criterion, and max depth tuning to guard against overfitting to synthetic edge cases.',
    implementation: 'Built with Python and Scikit-learn. Models were serialized via Joblib and served through an asynchronous FastAPI REST microservice. A responsive React frontend provides real-time telemetry inputs, dynamic risk gauges, and maintenance recommendation checklists.',
    evaluation: 'Evaluated using 5-fold cross-validation with Stratified K-Fold due to minor failure-case class imbalance. Scored on Precision, Recall, and ROC-AUC curve analysis.',
    results: 'Achieved 94.6% classification accuracy on unseen test benchmarks, with a 92.1% Recall on high-risk mechanical failure warnings. Sub-50ms inference latency makes it viable for edge or cloud fleet deployments.',
    futureImprovements: 'Integrate recurrent LSTM / Temporal Convolutional Networks (TCN) for continuous streaming time-series anomaly forecasting; deploy lightweight ONNX runtime on microcontrollers.'
  },
  {
    id: 'facial-attendance',
    title: 'Facial Attendance Recognition System: Biometric Vision Pipeline',
    badge: 'Computer Vision & Cloud',
    tagline: 'Contactless real-time attendance logging with deep facial embeddings and Supabase sync',
    problem: 'Academic lecture halls and commercial offices lose 10-15 minutes per session to manual attendance taking. Traditional fingerprint scanners cause bottlenecks and hygiene issues, while paper registers are susceptible to proxy check-ins.',
    dataset: 'Multi-angle, variable-lighting facial photo datasets of registered students and employees, augmented with horizontal flips, lighting normalization, and slight perspective skews.',
    approach: 'Two-stage computer vision workflow: high-speed face localization via Haar cascades / HOG detectors, followed by a deep metric-learning convolutional network producing 128-dimensional Euclidean face embeddings.',
    modelArchitecture: 'ResNet-based face embedding extractor trained on triplet loss to ensure intra-class compactness and inter-class separation, paired with nearest-neighbor vector comparison at a strict cosine distance threshold of 0.6.',
    implementation: 'Engineered in Python with OpenCV and the Face Recognition library. Integrated asynchronous cloud synchronization with Supabase PostgreSQL to log user IDs, timestamps, and confidence values without blocking the webcam frame rate.',
    evaluation: 'Tested under challenging conditions: varying illumination, partial side profiles (up to 35 degrees), eyeglasses, and subtle facial expression alterations.',
    results: 'Demonstrated near real-time (24+ FPS on standard CPU webcam) detection and verification with sub-second database logging. Zero duplicate registrations due to cooldown verification logic.',
    futureImprovements: 'Add 3D depth-map liveness verification (anti-spoofing against phone screen photos) and multi-face batch detection for wide-angle classroom surveillance cameras.'
  },
  {
    id: 'ai-house-price',
    title: 'AI House Price Predictor: Regularized Feature Engineering Engine',
    badge: 'Applied Regression',
    tagline: 'High-dimensional housing valuation using L2-regularized Ridge regression',
    problem: 'Property pricing data contains severe multicollinearity—living area, total square footage, room count, and neighborhood indices correlate strongly. Unregularized linear regression blows up coefficient weights, leading to erratic predictions on unseen homes.',
    dataset: 'Real estate sales dataset encompassing dozens of numerical and categorical variables (square footage, construction year, neighborhood, garage capacity, condition rating).',
    approach: 'Heavy focus on exploratory data analysis (EDA): log transformations of skewed target distributions, median imputation for missing values, StandardScaler normalization, and sparse One-Hot categorical encoding.',
    modelArchitecture: 'Ridge Regression with L2 penalty parameter (λ) optimized via cross-validated grid search. The L2 norm ensures stable, distributed weight coefficients across collinear feature subsets.',
    implementation: 'Scikit-learn pipeline saved with Joblib, exposed via FastAPI with robust Pydantic data schemas. Also mirrored as a live in-browser interactive lab using pure JavaScript for client-side pedagogical demonstration.',
    evaluation: 'Assessed using Root Mean Squared Error (RMSE) on log-price scale, Mean Absolute Percentage Error (MAPE), and coefficient of determination (R²).',
    results: 'Attained an R² score of 0.887 on out-of-fold validation splits, significantly outperforming ordinary least squares (OLS) and resisting outlier volatility.',
    futureImprovements: 'Benchmark gradient boosting architectures (XGBoost, LightGBM, CatBoost) and incorporate spatial geospatial coordinates with GIS neighborhood clustering.'
  },
  {
    id: 'many-digit-predictor',
    title: 'Many Digit Predictor: Multi-Stage Sequence Recognition',
    badge: 'Deep Learning',
    tagline: 'Contour extraction and convolutional neural network for handwritten sequence parsing',
    problem: 'Conventional MNIST digit classifiers fail when given real handwritten documents containing multi-digit numbers, varying stroke thicknesses, or non-centered inputs.',
    dataset: 'Augmented MNIST dataset expanded with synthetically generated multi-digit composites, affine transformations, noise injections, and custom drawing pad inputs.',
    approach: 'Hybrid computer vision + deep learning approach: image thresholding (Otsu binarization) followed by connected component / contour sorting along the X-axis, which isolates each digit before feeding it into a CNN.',
    modelArchitecture: 'Sequential CNN: Conv2D (32 filters, 3x3) → ReLU → MaxPool2D → Conv2D (64 filters, 3x3) → ReLU → MaxPool2D → Dropout (0.25) → Flatten → Dense (128) → Dropout (0.5) → Dense (10, Softmax).',
    implementation: 'Developed in Python utilizing TensorFlow, Keras, and OpenCV. Features an interactive drawing pad canvas for instant multi-digit recognition tests.',
    evaluation: 'Trained with Adam optimizer and Categorical Cross-Entropy loss over 20 epochs with early stopping. Evaluated on classification accuracy per digit and complete sequence accuracy.',
    results: 'Achieved 99.1% individual digit classification test accuracy. Correctly isolated and transcribed multi-digit numbers written with standard separation spacing.',
    futureImprovements: 'Implement Connectionist Temporal Classification (CTC) loss or CRNN architecture to transcribe touching and cursive handwritten digits without manual contour segmentation.'
  }
];
