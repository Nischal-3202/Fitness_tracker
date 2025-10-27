// Comprehensive Symptom-Disease Mapping with Weighted Relationships
const SYMPTOM_DISEASE_MAP = {
    'cough': [
        { name: 'Common Cold', severity: 1, weight: 0.8 },
        { name: 'Allergic Rhinitis', severity: 1, weight: 0.7 },
        { name: 'Bronchitis', severity: 2, weight: 0.9 },
        { name: 'Sinusitis', severity: 2, weight: 0.8 },
        { name: 'Pneumonia', severity: 3, weight: 0.85 },
        { name: 'Tuberculosis', severity: 3, weight: 0.6 },
        { name: 'Lung Cancer', severity: 4, weight: 0.4 },
        { name: 'Cystic Fibrosis', severity: 4, weight: 0.3 }
    ],
    'fever': [
        { name: 'Viral Infection', severity: 1, weight: 0.9 },
        { name: 'Roseola', severity: 1, weight: 0.6 },
        { name: 'Flu', severity: 2, weight: 0.85 },
        { name: 'Ear Infection', severity: 2, weight: 0.7 },
        { name: 'COVID-19', severity: 3, weight: 0.8 },
        { name: 'Malaria', severity: 3, weight: 0.5 },
        { name: 'Meningitis', severity: 4, weight: 0.4 },
        { name: 'Sepsis', severity: 4, weight: 0.3 }
    ],
    'shortness of breath': [
        { name: 'Anxiety', severity: 1, weight: 0.7 },
        { name: 'Allergies', severity: 1, weight: 0.6 },
        { name: 'Asthma', severity: 2, weight: 0.9 },
        { name: 'Anemia', severity: 2, weight: 0.5 },
        { name: 'COPD', severity: 3, weight: 0.8 },
        { name: 'Pulmonary Edema', severity: 3, weight: 0.6 },
        { name: 'Heart Failure', severity: 4, weight: 0.5 },
        { name: 'Pulmonary Embolism', severity: 4, weight: 0.4 }
    ],
    'headache': [
        { name: 'Tension Headache', severity: 1, weight: 0.9 },
        { name: 'Dehydration', severity: 1, weight: 0.7 },
        { name: 'Migraine', severity: 2, weight: 0.8 },
        { name: 'Sinus Headache', severity: 2, weight: 0.7 },
        { name: 'Meningitis', severity: 3, weight: 0.5 },
        { name: 'Encephalitis', severity: 3, weight: 0.4 },
        { name: 'Brain Tumor', severity: 4, weight: 0.3 },
        { name: 'Stroke', severity: 4, weight: 0.4 }
    ],
    'dizziness': [
        { name: 'Low Blood Sugar', severity: 1, weight: 0.7 },
        { name: 'Dehydration', severity: 1, weight: 0.8 },
        { name: 'Vertigo', severity: 2, weight: 0.9 },
        { name: 'Inner Ear Infection', severity: 2, weight: 0.7 },
        { name: 'Concussion', severity: 3, weight: 0.6 },
        { name: 'Multiple Sclerosis', severity: 3, weight: 0.4 },
        { name: 'Stroke', severity: 4, weight: 0.5 },
        { name: 'Brain Tumor', severity: 4, weight: 0.3 }
    ],
    'muscle pain': [
        { name: 'Overexertion', severity: 1, weight: 0.9 },
        { name: 'Stress', severity: 1, weight: 0.7 },
        { name: 'Fibromyalgia', severity: 2, weight: 0.8 },
        { name: 'Viral Myositis', severity: 2, weight: 0.7 },
        { name: 'Lyme Disease', severity: 3, weight: 0.5 },
        { name: 'Autoimmune Disorder', severity: 3, weight: 0.4 },
        { name: 'Polymyositis', severity: 4, weight: 0.3 },
        { name: 'Rhabdomyolysis', severity: 4, weight: 0.4 }
    ],
    'joint pain': [
        { name: 'Bursitis', severity: 1, weight: 0.8 },
        { name: 'Sprain', severity: 1, weight: 0.7 },
        { name: 'Osteoarthritis', severity: 2, weight: 0.9 },
        { name: 'Gout', severity: 2, weight: 0.7 },
        { name: 'Rheumatoid Arthritis', severity: 3, weight: 0.8 },
        { name: 'Lupus', severity: 3, weight: 0.6 },
        { name: 'Septic Arthritis', severity: 4, weight: 0.4 },
        { name: 'Bone Cancer', severity: 4, weight: 0.3 }
    ],
    'stomach pain': [
        { name: 'Indigestion', severity: 1, weight: 0.9 },
        { name: 'Gas', severity: 1, weight: 0.8 },
        { name: 'Gastritis', severity: 2, weight: 0.8 },
        { name: 'Ulcer', severity: 2, weight: 0.7 },
        { name: 'Appendicitis', severity: 3, weight: 0.6 },
        { name: 'Gallstones', severity: 3, weight: 0.5 },
        { name: 'Bowel Obstruction', severity: 4, weight: 0.4 },
        { name: 'Pancreatic Cancer', severity: 4, weight: 0.3 }
    ],
    'nausea': [
        { name: 'Motion Sickness', severity: 1, weight: 0.9 },
        { name: 'Food Intolerance', severity: 1, weight: 0.8 },
        { name: 'Gastroenteritis', severity: 2, weight: 0.9 },
        { name: 'Migraine', severity: 2, weight: 0.7 },
        { name: 'Pancreatitis', severity: 3, weight: 0.6 },
        { name: 'Kidney Stones', severity: 3, weight: 0.5 },
        { name: 'Brain Tumor', severity: 4, weight: 0.3 },
        { name: 'Heart Attack', severity: 4, weight: 0.4 }
    ],
    'fatigue': [
        { name: 'Sleep Deprivation', severity: 1, weight: 0.9 },
        { name: 'Stress', severity: 1, weight: 0.8 },
        { name: 'Anemia', severity: 2, weight: 0.8 },
        { name: 'Thyroid Disorder', severity: 2, weight: 0.7 },
        { name: 'Chronic Fatigue Syndrome', severity: 3, weight: 0.6 },
        { name: 'Lupus', severity: 3, weight: 0.5 },
        { name: 'Leukemia', severity: 4, weight: 0.4 },
        { name: 'Heart Failure', severity: 4, weight: 0.5 }
    ],
    'weight loss': [
        { name: 'Diet Change', severity: 1, weight: 0.8 },
        { name: 'Stress', severity: 1, weight: 0.7 },
        { name: 'Hyperthyroidism', severity: 2, weight: 0.8 },
        { name: 'Malabsorption', severity: 2, weight: 0.6 },
        { name: 'Diabetes', severity: 3, weight: 0.5 },
        { name: 'Crohn\'s Disease', severity: 3, weight: 0.6 },
        { name: 'Cancer', severity: 4, weight: 0.5 },
        { name: 'HIV/AIDS', severity: 4, weight: 0.4 }
    ],
    'skin rash': [
        { name: 'Contact Dermatitis', severity: 1, weight: 0.9 },
        { name: 'Heat Rash', severity: 1, weight: 0.8 },
        { name: 'Eczema', severity: 2, weight: 0.8 },
        { name: 'Psoriasis', severity: 2, weight: 0.7 },
        { name: 'Lupus', severity: 3, weight: 0.5 },
        { name: 'Lyme Disease', severity: 3, weight: 0.4 },
        { name: 'Toxic Epidermal Necrolysis', severity: 4, weight: 0.3 },
        { name: 'Stevens-Johnson Syndrome', severity: 4, weight: 0.3 }
    ],
    'chest pain': [
        { name: 'Costochondritis', severity: 1, weight: 0.8 },
        { name: 'Muscle Strain', severity: 1, weight: 0.7 },
        { name: 'GERD', severity: 2, weight: 0.8 },
        { name: 'Panic Attack', severity: 2, weight: 0.7 },
        { name: 'Pneumonia', severity: 3, weight: 0.6 },
        { name: 'Angina', severity: 3, weight: 0.5 },
        { name: 'Heart Attack', severity: 4, weight: 0.5 },
        { name: 'Aortic Dissection', severity: 4, weight: 0.3 }
    ],
    'swelling': [
        { name: 'Edema', severity: 1, weight: 0.8 },
        { name: 'Allergic Reaction', severity: 1, weight: 0.7 },
        { name: 'Cellulitis', severity: 2, weight: 0.8 },
        { name: 'Lymphedema', severity: 2, weight: 0.6 },
        { name: 'Deep Vein Thrombosis', severity: 3, weight: 0.5 },
        { name: 'Kidney Disease', severity: 3, weight: 0.5 },
        { name: 'Heart Failure', severity: 4, weight: 0.6 },
        { name: 'Liver Failure', severity: 4, weight: 0.4 }
    ],
    'vision problems': [
        { name: 'Eye Strain', severity: 1, weight: 0.9 },
        { name: 'Dry Eyes', severity: 1, weight: 0.8 },
        { name: 'Cataracts', severity: 2, weight: 0.7 },
        { name: 'Glaucoma', severity: 2, weight: 0.6 },
        { name: 'Diabetic Retinopathy', severity: 3, weight: 0.5 },
        { name: 'Macular Degeneration', severity: 3, weight: 0.5 },
        { name: 'Retinal Detachment', severity: 4, weight: 0.4 },
        { name: 'Brain Tumor', severity: 4, weight: 0.3 }
    ],
    'ear pain': [
        { name: 'Earwax Blockage', severity: 1, weight: 0.9 },
        { name: 'Pressure Change', severity: 1, weight: 0.7 },
        { name: 'Otitis Media', severity: 2, weight: 0.8 },
        { name: 'Swimmer\'s Ear', severity: 2, weight: 0.7 },
        { name: 'Mastoiditis', severity: 3, weight: 0.5 },
        { name: 'Temporomandibular Disorder', severity: 3, weight: 0.4 },
        { name: 'Cholesteatoma', severity: 4, weight: 0.3 },
        { name: 'Acoustic Neuroma', severity: 4, weight: 0.2 }
    ],
    'back pain': [
        { name: 'Muscle Strain', severity: 1, weight: 0.9 },
        { name: 'Poor Posture', severity: 1, weight: 0.8 },
        { name: 'Herniated Disc', severity: 2, weight: 0.8 },
        { name: 'Sciatica', severity: 2, weight: 0.7 },
        { name: 'Spinal Stenosis', severity: 3, weight: 0.6 },
        { name: 'Ankylosing Spondylitis', severity: 3, weight: 0.5 },
        { name: 'Metastatic Cancer', severity: 4, weight: 0.4 },
        { name: 'Spinal Infection', severity: 4, weight: 0.3 }
    ],
    'memory loss': [
        { name: 'Stress', severity: 1, weight: 0.8 },
        { name: 'Sleep Deprivation', severity: 1, weight: 0.7 },
        { name: 'Depression', severity: 2, weight: 0.7 },
        { name: 'Vitamin Deficiency', severity: 2, weight: 0.6 },
        { name: 'Concussion', severity: 3, weight: 0.5 },
        { name: 'Brain Injury', severity: 3, weight: 0.4 },
        { name: 'Alzheimer\'s Disease', severity: 4, weight: 0.5 },
        { name: 'Dementia', severity: 4, weight: 0.6 }
    ],
    'night sweats': [
        { name: 'Overheating', severity: 1, weight: 0.8 },
        { name: 'Anxiety', severity: 1, weight: 0.7 },
        { name: 'Hyperhidrosis', severity: 2, weight: 0.7 },
        { name: 'Menopause', severity: 2, weight: 0.8 },
        { name: 'Tuberculosis', severity: 3, weight: 0.5 },
        { name: 'Endocarditis', severity: 3, weight: 0.4 },
        { name: 'Lymphoma', severity: 4, weight: 0.5 },
        { name: 'Leukemia', severity: 4, weight: 0.4 }
    ],
    'leg cramps': [
        { name: 'Dehydration', severity: 1, weight: 0.8 },
        { name: 'Overuse', severity: 1, weight: 0.7 },
        { name: 'Electrolyte Imbalance', severity: 2, weight: 0.7 },
        { name: 'Varicose Veins', severity: 2, weight: 0.6 },
        { name: 'Peripheral Neuropathy', severity: 3, weight: 0.5 },
        { name: 'Multiple Sclerosis', severity: 3, weight: 0.4 },
        { name: 'ALS', severity: 4, weight: 0.3 },
        { name: 'Spinal Cord Injury', severity: 4, weight: 0.3 }
    ],
    'bloating': [
        { name: 'Overeating', severity: 1, weight: 0.9 },
        { name: 'Gas', severity: 1, weight: 0.8 },
        { name: 'Irritable Bowel Syndrome', severity: 2, weight: 0.8 },
        { name: 'Lactose Intolerance', severity: 2, weight: 0.7 },
        { name: 'Celiac Disease', severity: 3, weight: 0.6 },
        { name: 'Diverticulitis', severity: 3, weight: 0.5 },
        { name: 'Ovarian Cancer', severity: 4, weight: 0.4 },
        { name: 'Bowel Obstruction', severity: 4, weight: 0.5 }
    ],
    'constipation': [
        { name: 'Low Fiber Diet', severity: 1, weight: 0.9 },
        { name: 'Dehydration', severity: 1, weight: 0.8 },
        { name: 'Irritable Bowel Syndrome', severity: 2, weight: 0.7 },
        { name: 'Hypothyroidism', severity: 2, weight: 0.6 },
        { name: 'Diabetes', severity: 3, weight: 0.5 },
        { name: 'Parkinson\'s Disease', severity: 3, weight: 0.4 },
        { name: 'Colon Cancer', severity: 4, weight: 0.4 },
        { name: 'Spinal Cord Injury', severity: 4, weight: 0.3 }
    ],
    'hair loss': [
        { name: 'Telogen Effluvium', severity: 1, weight: 0.8 },
        { name: 'Traction Alopecia', severity: 1, weight: 0.7 },
        { name: 'Androgenetic Alopecia', severity: 2, weight: 0.8 },
        { name: 'Thyroid Disorder', severity: 2, weight: 0.6 },
        { name: 'Lupus', severity: 3, weight: 0.5 },
        { name: 'Autoimmune Disorder', severity: 3, weight: 0.4 },
        { name: 'Chemotherapy', severity: 4, weight: 0.7 },
        { name: 'Radiation Therapy', severity: 4, weight: 0.6 }
    ],
    'tremors': [
        { name: 'Caffeine Overdose', severity: 1, weight: 0.8 },
        { name: 'Stress', severity: 1, weight: 0.7 },
        { name: 'Essential Tremor', severity: 2, weight: 0.8 },
        { name: 'Hyperthyroidism', severity: 2, weight: 0.6 },
        { name: 'Multiple Sclerosis', severity: 3, weight: 0.5 },
        { name: 'Alcohol Withdrawal', severity: 3, weight: 0.5 },
        { name: 'Parkinson\'s Disease', severity: 4, weight: 0.6 },
        { name: 'Huntington\'s Disease', severity: 4, weight: 0.3 }
    ],
    'numbness': [
        { name: 'Pinched Nerve', severity: 1, weight: 0.8 },
        { name: 'Poor Circulation', severity: 1, weight: 0.7 },
        { name: 'Carpal Tunnel Syndrome', severity: 2, weight: 0.8 },
        { name: 'Vitamin B12 Deficiency', severity: 2, weight: 0.6 },
        { name: 'Multiple Sclerosis', severity: 3, weight: 0.5 },
        { name: 'Diabetes', severity: 3, weight: 0.6 },
        { name: 'Stroke', severity: 4, weight: 0.5 },
        { name: 'Spinal Cord Injury', severity: 4, weight: 0.4 }
    ],
    'rapid heartbeat': [
        { name: 'Anxiety', severity: 1, weight: 0.8 },
        { name: 'Caffeine', severity: 1, weight: 0.7 },
        { name: 'Anemia', severity: 2, weight: 0.7 },
        { name: 'Dehydration', severity: 2, weight: 0.6 },
        { name: 'Hyperthyroidism', severity: 3, weight: 0.6 },
        { name: 'Arrhythmia', severity: 3, weight: 0.5 },
        { name: 'Heart Attack', severity: 4, weight: 0.5 },
        { name: 'Cardiac Arrest', severity: 4, weight: 0.3 }
    ],
    'abdominal distension': [
        { name: 'Bloating', severity: 1, weight: 0.9 },
        { name: 'Constipation', severity: 1, weight: 0.8 },
        { name: 'Irritable Bowel Syndrome', severity: 2, weight: 0.8 },
        { name: 'Diverticulosis', severity: 2, weight: 0.6 },
        { name: 'Liver Disease', severity: 3, weight: 0.5 },
        { name: 'Ascites', severity: 3, weight: 0.5 },
        { name: 'Ovarian Cancer', severity: 4, weight: 0.4 },
        { name: 'Bowel Obstruction', severity: 4, weight: 0.5 }
    ],
    'acid reflux': [
        { name: 'Overeating', severity: 1, weight: 0.9 },
        { name: 'Spicy Food', severity: 1, weight: 0.8 },
        { name: 'GERD', severity: 2, weight: 0.9 },
        { name: 'Hiatal Hernia', severity: 2, weight: 0.7 },
        { name: 'Esophagitis', severity: 3, weight: 0.6 },
        { name: 'Barrett\'s Esophagus', severity: 3, weight: 0.5 },
        { name: 'Esophageal Cancer', severity: 4, weight: 0.3 },
        { name: 'Stomach Cancer', severity: 4, weight: 0.3 }
    ],
    'ankle swelling': [
        { name: 'Prolonged Standing', severity: 1, weight: 0.8 },
        { name: 'Pregnancy', severity: 1, weight: 0.7 },
        { name: 'Venous Insufficiency', severity: 2, weight: 0.8 },
        { name: 'Lymphedema', severity: 2, weight: 0.6 },
        { name: 'Deep Vein Thrombosis', severity: 3, weight: 0.5 },
        { name: 'Kidney Disease', severity: 3, weight: 0.5 },
        { name: 'Heart Failure', severity: 4, weight: 0.6 },
        { name: 'Liver Failure', severity: 4, weight: 0.4 }
    ],
    'anxiety': [
        { name: 'Stress', severity: 1, weight: 0.9 },
        { name: 'Caffeine', severity: 1, weight: 0.7 },
        { name: 'Generalized Anxiety Disorder', severity: 2, weight: 0.8 },
        { name: 'Social Anxiety', severity: 2, weight: 0.7 },
        { name: 'Panic Disorder', severity: 3, weight: 0.6 },
        { name: 'PTSD', severity: 3, weight: 0.5 },
        { name: 'Bipolar Disorder', severity: 4, weight: 0.4 },
        { name: 'Schizophrenia', severity: 4, weight: 0.3 }
    ],
    'bad breath': [
        { name: 'Poor Oral Hygiene', severity: 1, weight: 0.9 },
        { name: 'Dry Mouth', severity: 1, weight: 0.7 },
        { name: 'Sinus Infection', severity: 2, weight: 0.7 },
        { name: 'Tonsillitis', severity: 2, weight: 0.6 },
        { name: 'Gum Disease', severity: 3, weight: 0.6 },
        { name: 'Liver Disease', severity: 3, weight: 0.4 },
        { name: 'Oral Cancer', severity: 4, weight: 0.3 },
        { name: 'Lung Cancer', severity: 4, weight: 0.3 }
    ],
    'bleeding gums': [
        { name: 'Brushing Too Hard', severity: 1, weight: 0.8 },
        { name: 'Vitamin C Deficiency', severity: 1, weight: 0.6 },
        { name: 'Gingivitis', severity: 2, weight: 0.8 },
        { name: 'Periodontitis', severity: 2, weight: 0.7 },
        { name: 'Leukemia', severity: 3, weight: 0.4 },
        { name: 'Hemophilia', severity: 3, weight: 0.3 },
        { name: 'Aplastic Anemia', severity: 4, weight: 0.3 },
        { name: 'Advanced Periodontitis', severity: 4, weight: 0.5 }
    ],
    'blue lips': [
        { name: 'Cold Exposure', severity: 1, weight: 0.8 },
        { name: 'Altitude Sickness', severity: 1, weight: 0.6 },
        { name: 'Asthma Attack', severity: 2, weight: 0.7 },
        { name: 'Bronchitis', severity: 2, weight: 0.5 },
        { name: 'Pneumonia', severity: 3, weight: 0.5 },
        { name: 'COPD', severity: 3, weight: 0.6 },
        { name: 'Heart Failure', severity: 4, weight: 0.5 },
        { name: 'Pulmonary Embolism', severity: 4, weight: 0.4 }
    ],
    'body aches': [
        { name: 'Overexertion', severity: 1, weight: 0.9 },
        { name: 'Flu', severity: 1, weight: 0.8 },
        { name: 'Fibromyalgia', severity: 2, weight: 0.7 },
        { name: 'Chronic Fatigue Syndrome', severity: 2, weight: 0.6 },
        { name: 'Lupus', severity: 3, weight: 0.5 },
        { name: 'Rheumatoid Arthritis', severity: 3, weight: 0.5 },
        { name: 'Leukemia', severity: 4, weight: 0.4 },
        { name: 'Multiple Myeloma', severity: 4, weight: 0.3 }
    ],
    'bone pain': [
        { name: 'Overuse', severity: 1, weight: 0.8 },
        { name: 'Vitamin D Deficiency', severity: 1, weight: 0.7 },
        { name: 'Osteoporosis', severity: 2, weight: 0.8 },
        { name: 'Paget\'s Disease', severity: 2, weight: 0.5 },
        { name: 'Osteomyelitis', severity: 3, weight: 0.5 },
        { name: 'Metastatic Cancer', severity: 3, weight: 0.4 },
        { name: 'Bone Cancer', severity: 4, weight: 0.3 },
        { name: 'Multiple Myeloma', severity: 4, weight: 0.4 }
    ],
    'bruising easily': [
        { name: 'Aging Skin', severity: 1, weight: 0.8 },
        { name: 'Vitamin Deficiency', severity: 1, weight: 0.7 },
        { name: 'Low Platelet Count', severity: 2, weight: 0.6 },
        { name: 'Cirrhosis', severity: 2, weight: 0.5 },
        { name: 'Leukemia', severity: 3, weight: 0.5 },
        { name: 'Hemophilia', severity: 3, weight: 0.4 },
        { name: 'Aplastic Anemia', severity: 4, weight: 0.3 },
        { name: 'Advanced Liver Disease', severity: 4, weight: 0.4 }
    ],
    'burning sensation': [
        { name: 'Sunburn', severity: 1, weight: 0.9 },
        { name: 'Allergic Reaction', severity: 1, weight: 0.7 },
        { name: 'Shingles', severity: 2, weight: 0.7 },
        { name: 'Nerve Irritation', severity: 2, weight: 0.6 },
        { name: 'Multiple Sclerosis', severity: 3, weight: 0.5 },
        { name: 'Diabetic Neuropathy', severity: 3, weight: 0.5 },
        { name: 'Spinal Cord Injury', severity: 4, weight: 0.4 },
        { name: 'Complex Regional Pain Syndrome', severity: 4, weight: 0.3 }
    ],
    'chills': [
        { name: 'Cold Environment', severity: 1, weight: 0.8 },
        { name: 'Flu', severity: 1, weight: 0.7 },
        { name: 'Malaria', severity: 2, weight: 0.5 },
        { name: 'Urinary Tract Infection', severity: 2, weight: 0.6 },
        { name: 'Pneumonia', severity: 3, weight: 0.6 },
        { name: 'Endocarditis', severity: 3, weight: 0.4 },
        { name: 'Sepsis', severity: 4, weight: 0.5 },
        { name: 'Meningitis', severity: 4, weight: 0.4 }
    ],
    'cold hands and feet': [
        { name: 'Cold Environment', severity: 1, weight: 0.9 },
        { name: 'Poor Circulation', severity: 1, weight: 0.8 },
        { name: 'Raynaud\'s Disease', severity: 2, weight: 0.7 },
        { name: 'Anemia', severity: 2, weight: 0.6 },
        { name: 'Hypothyroidism', severity: 3, weight: 0.5 },
        { name: 'Diabetes', severity: 3, weight: 0.6 },
        { name: 'Peripheral Artery Disease', severity: 4, weight: 0.5 },
        { name: 'Autoimmune Disorder', severity: 4, weight: 0.4 }
    ],
    'confusion': [
        { name: 'Dehydration', severity: 1, weight: 0.8 },
        { name: 'Sleep Deprivation', severity: 1, weight: 0.7 },
        { name: 'Concussion', severity: 2, weight: 0.6 },
        { name: 'Medication Side Effect', severity: 2, weight: 0.7 },
        { name: 'Severe Infection', severity: 3, weight: 0.5 },
        { name: 'Brain Injury', severity: 3, weight: 0.5 },
        { name: 'Stroke', severity: 4, weight: 0.6 },
        { name: 'Brain Tumor', severity: 4, weight: 0.4 }
    ],
    'cyanosis': [
        { name: 'Cold Exposure', severity: 1, weight: 0.8 },
        { name: 'Altitude Sickness', severity: 1, weight: 0.6 },
        { name: 'Asthma Attack', severity: 2, weight: 0.7 },
        { name: 'Pneumonia', severity: 2, weight: 0.5 },
        { name: 'COPD', severity: 3, weight: 0.6 },
        { name: 'Pulmonary Hypertension', severity: 3, weight: 0.4 },
        { name: 'Heart Failure', severity: 4, weight: 0.5 },
        { name: 'Pulmonary Embolism', severity: 4, weight: 0.4 }
    ],
    'dark urine': [
        { name: 'Dehydration', severity: 1, weight: 0.9 },
        { name: 'Food Dyes', severity: 1, weight: 0.7 },
        { name: 'Hepatitis', severity: 2, weight: 0.6 },
        { name: 'Gallstones', severity: 2, weight: 0.5 },
        { name: 'Liver Disease', severity: 3, weight: 0.6 },
        { name: 'Kidney Stones', severity: 3, weight: 0.5 },
        { name: 'Liver Cancer', severity: 4, weight: 0.4 },
        { name: 'Kidney Failure', severity: 4, weight: 0.5 }
    ],
    'decreased appetite': [
        { name: 'Stress', severity: 1, weight: 0.8 },
        { name: 'Medication Side Effect', severity: 1, weight: 0.7 },
        { name: 'Depression', severity: 2, weight: 0.7 },
        { name: 'Thyroid Disorder', severity: 2, weight: 0.6 },
        { name: 'Hepatitis', severity: 3, weight: 0.5 },
        { name: 'Kidney Disease', severity: 3, weight: 0.5 },
        { name: 'Cancer', severity: 4, weight: 0.6 },
        { name: 'HIV/AIDS', severity: 4, weight: 0.4 }
    ],
    'difficulty swallowing': [
        { name: 'Dry Mouth', severity: 1, weight: 0.8 },
        { name: 'Anxiety', severity: 1, weight: 0.6 },
        { name: 'GERD', severity: 2, weight: 0.7 },
        { name: 'Esophagitis', severity: 2, weight: 0.6 },
        { name: 'Esophageal Stricture', severity: 3, weight: 0.5 },
        { name: 'Myasthenia Gravis', severity: 3, weight: 0.4 },
        { name: 'Esophageal Cancer', severity: 4, weight: 0.4 },
        { name: 'ALS', severity: 4, weight: 0.3 }
    ],
    'dry mouth': [
        { name: 'Dehydration', severity: 1, weight: 0.9 },
        { name: 'Mouth Breathing', severity: 1, weight: 0.7 },
        { name: 'Medication Side Effect', severity: 2, weight: 0.8 },
        { name: 'Sjögren\'s Syndrome', severity: 2, weight: 0.6 },
        { name: 'Diabetes', severity: 3, weight: 0.5 },
        { name: 'HIV', severity: 3, weight: 0.4 },
        { name: 'Radiation Therapy', severity: 4, weight: 0.5 },
        { name: 'Autoimmune Disorder', severity: 4, weight: 0.4 }
    ],
    'foot pain': [
        { name: 'Ill-fitting Shoes', severity: 1, weight: 0.9 },
        { name: 'Overuse', severity: 1, weight: 0.8 },
        { name: 'Plantar Fasciitis', severity: 2, weight: 0.8 },
        { name: 'Bunion', severity: 2, weight: 0.7 },
        { name: 'Gout', severity: 3, weight: 0.6 },
        { name: 'Arthritis', severity: 3, weight: 0.5 },
        { name: 'Diabetic Neuropathy', severity: 4, weight: 0.5 },
        { name: 'Peripheral Artery Disease', severity: 4, weight: 0.4 }
    ],
    'hair growth': [
        { name: 'Hormonal Fluctuation', severity: 1, weight: 0.8 },
        { name: 'Medication Side Effect', severity: 1, weight: 0.7 },
        { name: 'Polycystic Ovary Syndrome', severity: 2, weight: 0.7 },
        { name: 'Hirsutism', severity: 2, weight: 0.6 },
        { name: 'Adrenal Disorder', severity: 3, weight: 0.5 },
        { name: 'Thyroid Disorder', severity: 3, weight: 0.4 },
        { name: 'Adrenal Tumor', severity: 4, weight: 0.3 },
        { name: 'Ovarian Tumor', severity: 4, weight: 0.3 }
    ],
    'hallucinations': [
        { name: 'Sleep Deprivation', severity: 1, weight: 0.7 },
        { name: 'Fever', severity: 1, weight: 0.6 },
        { name: 'Migraine', severity: 2, weight: 0.5 },
        { name: 'Epilepsy', severity: 2, weight: 0.5 },
        { name: 'Brain Injury', severity: 3, weight: 0.4 },
        { name: 'Parkinson\'s Disease', severity: 3, weight: 0.4 },
        { name: 'Schizophrenia', severity: 4, weight: 0.6 },
        { name: 'Brain Tumor', severity: 4, weight: 0.3 }
    ],
    'hoarse voice': [
        { name: 'Overuse', severity: 1, weight: 0.9 },
        { name: 'Allergies', severity: 1, weight: 0.7 },
        { name: 'Laryngitis', severity: 2, weight: 0.8 },
        { name: 'Acid Reflux', severity: 2, weight: 0.7 },
        { name: 'Vocal Cord Nodules', severity: 3, weight: 0.6 },
        { name: 'Thyroid Disorder', severity: 3, weight: 0.5 },
        { name: 'Throat Cancer', severity: 4, weight: 0.4 },
        { name: 'Lung Cancer', severity: 4, weight: 0.3 }
    ],
    'jaw pain': [
        { name: 'Teeth Grinding', severity: 1, weight: 0.8 },
        { name: 'Stress', severity: 1, weight: 0.7 },
        { name: 'TMJ Disorder', severity: 2, weight: 0.8 },
        { name: 'Sinus Infection', severity: 2, weight: 0.5 },
        { name: 'Trigeminal Neuralgia', severity: 3, weight: 0.5 },
        { name: 'Arthritis', severity: 3, weight: 0.4 },
        { name: 'Heart Attack', severity: 4, weight: 0.5 },
        { name: 'Oral Cancer', severity: 4, weight: 0.3 }
    ],
    'loss of taste': [
        { name: 'Common Cold', severity: 1, weight: 0.8 },
        { name: 'Allergies', severity: 1, weight: 0.6 },
        { name: 'COVID-19', severity: 2, weight: 0.7 },
        { name: 'Zinc Deficiency', severity: 2, weight: 0.5 },
        { name: 'Bell\'s Palsy', severity: 3, weight: 0.4 },
        { name: 'Parkinson\'s Disease', severity: 3, weight: 0.5 },
        { name: 'Brain Tumor', severity: 4, weight: 0.3 },
        { name: 'Alzheimer\'s Disease', severity: 4, weight: 0.4 }
    ],
    'muscle weakness': [
        { name: 'Overexertion', severity: 1, weight: 0.8 },
        { name: 'Aging', severity: 1, weight: 0.7 },
        { name: 'Hypothyroidism', severity: 2, weight: 0.6 },
        { name: 'Electrolyte Imbalance', severity: 2, weight: 0.5 },
        { name: 'Multiple Sclerosis', severity: 3, weight: 0.5 },
        { name: 'Myasthenia Gravis', severity: 3, weight: 0.6 },
        { name: 'ALS', severity: 4, weight: 0.4 },
        { name: 'Muscular Dystrophy', severity: 4, weight: 0.5 }
    ],
    'pale skin': [
        { name: 'Cold Exposure', severity: 1, weight: 0.8 },
        { name: 'Genetics', severity: 1, weight: 0.7 },
        { name: 'Anemia', severity: 2, weight: 0.8 },
        { name: 'Vitamin Deficiency', severity: 2, weight: 0.6 },
        { name: 'Liver Disease', severity: 3, weight: 0.5 },
        { name: 'Kidney Disease', severity: 3, weight: 0.5 },
        { name: 'Leukemia', severity: 4, weight: 0.5 },
        { name: 'Bone Marrow Disorder', severity: 4, weight: 0.4 }
    ],
    'pinpoint pupils': [
        { name: 'Bright Light', severity: 1, weight: 0.9 },
        { name: 'Aging', severity: 1, weight: 0.6 },
        { name: 'Medication Side Effect', severity: 2, weight: 0.7 },
        { name: 'Nerve Agent Exposure', severity: 2, weight: 0.4 },
        { name: 'Brain Stem Injury', severity: 3, weight: 0.5 },
        { name: 'Pontine Hemorrhage', severity: 3, weight: 0.3 },
        { name: 'Opioid Overdose', severity: 4, weight: 0.6 },
        { name: 'Severe Brain Damage', severity: 4, weight: 0.3 }
    ],
    'poor concentration': [
        { name: 'Stress', severity: 1, weight: 0.8 },
        { name: 'Sleep Deprivation', severity: 1, weight: 0.7 },
        { name: 'ADHD', severity: 2, weight: 0.8 },
        { name: 'Depression', severity: 2, weight: 0.7 },
        { name: 'Concussion', severity: 3, weight: 0.5 },
        { name: 'Chronic Fatigue Syndrome', severity: 3, weight: 0.5 },
        { name: 'Dementia', severity: 4, weight: 0.6 },
        { name: 'Brain Tumor', severity: 4, weight: 0.4 }
    ],
    'random body twitches': [
        { name: 'Stress', severity: 1, weight: 0.8 },
        { name: 'Caffeine', severity: 1, weight: 0.7 },
        { name: 'Essential Tremor', severity: 2, weight: 0.7 },
        { name: 'Magnesium Deficiency', severity: 2, weight: 0.6 },
        { name: 'Multiple Sclerosis', severity: 3, weight: 0.5 },
        { name: 'Parkinson\'s Disease', severity: 3, weight: 0.5 },
        { name: 'ALS', severity: 4, weight: 0.4 },
        { name: 'Huntington\'s Disease', severity: 4, weight: 0.3 }
    ],
    'sensitivity to light': [
        { name: 'Eye Strain', severity: 1, weight: 0.9 },
        { name: 'Migraine', severity: 1, weight: 0.8 },
        { name: 'Conjunctivitis', severity: 2, weight: 0.7 },
        { name: 'Corneal Abrasion', severity: 2, weight: 0.6 },
        { name: 'Meningitis', severity: 3, weight: 0.5 },
        { name: 'Encephalitis', severity: 3, weight: 0.4 },
        { name: 'Brain Tumor', severity: 4, weight: 0.4 },
        { name: 'Glaucoma', severity: 4, weight: 0.5 }
    ]
};

// Disease co-occurrence probabilities (simplified example)
const DISEASE_RELATIONS = {
    'Common Cold': {
        'Fever': 0.7,
        'Fatigue': 0.6,
        'Sore Throat': 0.8,
        'Runny Nose': 0.9,
        'Sneezing': 0.85,
        'Cough': 0.7
    },
    'Flu': {
        'Fever': 0.9,
        'Body Aches': 0.85,
        'Fatigue': 0.8,
        'Cough': 0.7,
        'Headache': 0.75,
        'Chills': 0.8
    },
    'Allergies': {
        'Sneezing': 0.9,
        'Itchy Eyes': 0.85,
        'Runny Nose': 0.9,
        'Congestion': 0.8,
        'Watery Eyes': 0.75
    },
    'Sinusitis': {
        'Facial Pain': 0.8,
        'Headache': 0.7,
        'Nasal Congestion': 0.9,
        'Postnasal Drip': 0.85,
        'Loss of Smell': 0.6
    },
    'Bronchitis': {
        'Cough': 0.95,
        'Mucus Production': 0.9,
        'Fatigue': 0.7,
        'Shortness of Breath': 0.6,
        'Chest Discomfort': 0.65
    },
    'Pneumonia': {
        'Cough': 0.9,
        'Fever': 0.85,
        'Shortness of Breath': 0.8,
        'Chest Pain': 0.7,
        'Fatigue': 0.75
    },
    'Asthma': {
        'Wheezing': 0.9,
        'Shortness of Breath': 0.95,
        'Chest Tightness': 0.85,
        'Cough': 0.7
    },
    'COVID-19': {
        'Fever': 0.8,
        'Cough': 0.85,
        'Fatigue': 0.75,
        'Loss of Taste/Smell': 0.7,
        'Shortness of Breath': 0.65,
        'Body Aches': 0.6
    },
    'Strep Throat': {
        'Sore Throat': 0.95,
        'Fever': 0.85,
        'Swollen Lymph Nodes': 0.8,
        'Difficulty Swallowing': 0.75,
        'Headache': 0.6
    },
    'Ear Infection': {
        'Ear Pain': 0.95,
        'Hearing Loss': 0.7,
        'Fever': 0.6,
        'Drainage from Ear': 0.5,
        'Dizziness': 0.4
    },
    'Gastroenteritis': {
        'Diarrhea': 0.9,
        'Nausea': 0.85,
        'Vomiting': 0.8,
        'Abdominal Pain': 0.75,
        'Fever': 0.6
    },
    'GERD': {
        'Heartburn': 0.95,
        'Regurgitation': 0.8,
        'Chest Pain': 0.7,
        'Difficulty Swallowing': 0.6,
        'Chronic Cough': 0.5
    },
    'Irritable Bowel Syndrome': {
        'Abdominal Pain': 0.9,
        'Bloating': 0.85,
        'Diarrhea': 0.7,
        'Constipation': 0.7,
        'Gas': 0.8
    },
    'Ulcerative Colitis': {
        'Diarrhea': 0.9,
        'Blood in Stool': 0.8,
        'Abdominal Pain': 0.85,
        'Weight Loss': 0.7,
        'Fatigue': 0.75
    },
    'Appendicitis': {
        'Abdominal Pain': 0.95,
        'Nausea': 0.85,
        'Vomiting': 0.8,
        'Loss of Appetite': 0.75,
        'Fever': 0.7
    },
    'Migraine': {
        'Headache': 0.95,
        'Nausea': 0.85,
        'Sensitivity to Light': 0.8,
        'Sensitivity to Sound': 0.75,
        'Aura': 0.5
    },
    'Tension Headache': {
        'Headache': 0.95,
        'Pressure Around Forehead': 0.8,
        'Tenderness on Scalp': 0.7,
        'Neck Pain': 0.6
    },
    'Cluster Headache': {
        'Severe Headache': 0.95,
        'Pain Around One Eye': 0.9,
        'Red Eye': 0.7,
        'Nasal Congestion': 0.6,
        'Restlessness': 0.8
    },
    'Conjunctivitis': {
        'Red Eyes': 0.95,
        'Itchy Eyes': 0.85,
        'Eye Discharge': 0.8,
        'Tearing': 0.75,
        'Light Sensitivity': 0.6
    },
    'Urinary Tract Infection': {
        'Painful Urination': 0.95,
        'Frequent Urination': 0.9,
        'Urgency to Urinate': 0.85,
        'Lower Abdominal Pain': 0.7,
        'Cloudy Urine': 0.6
    },
    'Kidney Stones': {
        'Severe Flank Pain': 0.95,
        'Blood in Urine': 0.8,
        'Nausea': 0.75,
        'Vomiting': 0.7,
        'Painful Urination': 0.65
    },
    'Hypertension': {
        'Headache': 0.6,
        'Dizziness': 0.5,
        'Blurred Vision': 0.4,
        'Shortness of Breath': 0.5,
        'Nosebleeds': 0.3
    },
    'Diabetes': {
        'Increased Thirst': 0.8,
        'Frequent Urination': 0.85,
        'Fatigue': 0.75,
        'Blurred Vision': 0.6,
        'Slow Healing': 0.7
    },
    'Hypothyroidism': {
        'Fatigue': 0.9,
        'Weight Gain': 0.8,
        'Cold Intolerance': 0.75,
        'Dry Skin': 0.7,
        'Constipation': 0.65
    },
    'Hyperthyroidism': {
        'Weight Loss': 0.8,
        'Rapid Heartbeat': 0.85,
        'Nervousness': 0.75,
        'Sweating': 0.7,
        'Heat Intolerance': 0.7
    },
    'Anemia': {
        'Fatigue': 0.9,
        'Weakness': 0.85,
        'Pale Skin': 0.7,
        'Shortness of Breath': 0.75,
        'Dizziness': 0.6
    },
    'Osteoarthritis': {
        'Joint Pain': 0.95,
        'Stiffness': 0.8,
        'Swelling': 0.7,
        'Decreased Range of Motion': 0.75,
        'Grating Sensation': 0.6
    },
    'Rheumatoid Arthritis': {
        'Joint Pain': 0.9,
        'Morning Stiffness': 0.85,
        'Swollen Joints': 0.8,
        'Fatigue': 0.75,
        'Fever': 0.5
    },
    'Gout': {
        'Severe Joint Pain': 0.95,
        'Swelling': 0.9,
        'Redness': 0.85,
        'Warmth in Joint': 0.8,
        'Limited Mobility': 0.7
    },
    'Fibromyalgia': {
        'Widespread Pain': 0.95,
        'Fatigue': 0.9,
        'Sleep Problems': 0.85,
        'Cognitive Difficulties': 0.7,
        'Headaches': 0.6
    },
    'Lupus': {
        'Fatigue': 0.9,
        'Joint Pain': 0.85,
        'Rash': 0.8,
        'Fever': 0.7,
        'Sensitivity to Sun': 0.75
    },
    'Psoriasis': {
        'Red Patches': 0.95,
        'Silvery Scales': 0.9,
        'Dry Skin': 0.8,
        'Itching': 0.85,
        'Burning': 0.6
    },
    'Eczema': {
        'Itchy Skin': 0.95,
        'Redness': 0.9,
        'Dry Skin': 0.85,
        'Rashes': 0.8,
        'Swelling': 0.6
    },
    'Shingles': {
        'Pain': 0.95,
        'Rash': 0.9,
        'Burning': 0.85,
        'Sensitivity to Touch': 0.8,
        'Itching': 0.7
    },
    'Chickenpox': {
        'Itchy Rash': 0.95,
        'Fever': 0.85,
        'Fatigue': 0.7,
        'Loss of Appetite': 0.6,
        'Headache': 0.5
    },
    'Measles': {
        'Fever': 0.95,
        'Cough': 0.8,
        'Runny Nose': 0.75,
        'Red Eyes': 0.7,
        'Rash': 0.9
    },
    'Mumps': {
        'Swollen Salivary Glands': 0.95,
        'Fever': 0.8,
        'Headache': 0.7,
        'Muscle Aches': 0.6,
        'Loss of Appetite': 0.6
    },
    'Mononucleosis': {
        'Fatigue': 0.95,
        'Sore Throat': 0.85,
        'Fever': 0.8,
        'Swollen Lymph Nodes': 0.9,
        'Headache': 0.6
    },
    'Hepatitis A': {
        'Fatigue': 0.9,
        'Nausea': 0.8,
        'Abdominal Pain': 0.75,
        'Loss of Appetite': 0.7,
        'Jaundice': 0.8
    },
    'Hepatitis B': {
        'Fatigue': 0.9,
        'Nausea': 0.8,
        'Abdominal Pain': 0.75,
        'Dark Urine': 0.7,
        'Jaundice': 0.8
    },
    'Hepatitis C': {
        'Fatigue': 0.9,
        'Nausea': 0.7,
        'Muscle Aches': 0.6,
        'Jaundice': 0.7,
        'Dark Urine': 0.65
    },
    'Tuberculosis': {
        'Cough': 0.9,
        'Fever': 0.8,
        'Night Sweats': 0.75,
        'Weight Loss': 0.7,
        'Fatigue': 0.8
    },
    'Malaria': {
        'Fever': 0.95,
        'Chills': 0.9,
        'Headache': 0.8,
        'Nausea': 0.7,
        'Muscle Pain': 0.7
    },
    'Dengue Fever': {
        'High Fever': 0.95,
        'Severe Headache': 0.9,
        'Pain Behind Eyes': 0.8,
        'Joint Pain': 0.85,
        'Rash': 0.7
    },
    'Lyme Disease': {
        'Rash': 0.9,
        'Fever': 0.8,
        'Fatigue': 0.85,
        'Headache': 0.7,
        'Joint Pain': 0.75
    },
    'HIV/AIDS': {
        'Fever': 0.8,
        'Fatigue': 0.85,
        'Swollen Lymph Nodes': 0.7,
        'Weight Loss': 0.75,
        'Night Sweats': 0.7
    },
    'Meningitis': {
        'Headache': 0.95,
        'Fever': 0.9,
        'Stiff Neck': 0.85,
        'Nausea': 0.8,
        'Sensitivity to Light': 0.75
    },
    'Encephalitis': {
        'Headache': 0.9,
        'Fever': 0.85,
        'Confusion': 0.8,
        'Seizures': 0.6,
        'Sensitivity to Light': 0.7
    },
    'Epilepsy': {
        'Seizures': 0.95,
        'Temporary Confusion': 0.7,
        'Staring Spells': 0.6,
        'Uncontrollable Movements': 0.8,
        'Loss of Consciousness': 0.7
    },
    'Parkinson\'s Disease': {
        'Tremor': 0.9,
        'Stiffness': 0.85,
        'Slow Movement': 0.8,
        'Balance Problems': 0.75,
        'Speech Changes': 0.6
    },
    'Alzheimer\'s Disease': {
        'Memory Loss': 0.95,
        'Confusion': 0.9,
        'Difficulty Concentrating': 0.8,
        'Personality Changes': 0.75,
        'Disorientation': 0.8
    },
    'Multiple Sclerosis': {
        'Fatigue': 0.9,
        'Numbness': 0.85,
        'Weakness': 0.8,
        'Vision Problems': 0.75,
        'Balance Problems': 0.7
    },
    'Stroke': {
        'Face Drooping': 0.9,
        'Arm Weakness': 0.85,
        'Speech Difficulty': 0.9,
        'Confusion': 0.8,
        'Vision Problems': 0.7
    },
    'Heart Attack': {
        'Chest Pain': 0.95,
        'Shortness of Breath': 0.9,
        'Pain in Arm': 0.8,
        'Nausea': 0.7,
        'Cold Sweat': 0.75
    },
    'Angina': {
        'Chest Pain': 0.95,
        'Pressure in Chest': 0.9,
        'Shortness of Breath': 0.8,
        'Fatigue': 0.6,
        'Nausea': 0.5
    },
    'Heart Failure': {
        'Shortness of Breath': 0.95,
        'Fatigue': 0.9,
        'Swelling in Legs': 0.85,
        'Rapid Heartbeat': 0.7,
        'Persistent Cough': 0.6
    },
    'Arrhythmia': {
        'Palpitations': 0.95,
        'Dizziness': 0.8,
        'Shortness of Breath': 0.7,
        'Chest Pain': 0.6,
        'Fainting': 0.5
    },
    'Chronic Obstructive Pulmonary Disease': {
        'Shortness of Breath': 0.95,
        'Wheezing': 0.9,
        'Chronic Cough': 0.85,
        'Chest Tightness': 0.8,
        'Frequent Respiratory Infections': 0.7
    },
    'Emphysema': {
        'Shortness of Breath': 0.95,
        'Chronic Cough': 0.8,
        'Wheezing': 0.75,
        'Fatigue': 0.7,
        'Weight Loss': 0.6
    },
    'Chronic Bronchitis': {
        'Chronic Cough': 0.95,
        'Mucus Production': 0.9,
        'Shortness of Breath': 0.8,
        'Wheezing': 0.7,
        'Chest Discomfort': 0.6
    },
    'Sleep Apnea': {
        'Loud Snoring': 0.9,
        'Gasping for Air': 0.8,
        'Daytime Sleepiness': 0.95,
        'Morning Headache': 0.6,
        'Irritability': 0.5
    },
    'Obesity': {
        'Excess Body Fat': 1.0,
        'Shortness of Breath': 0.7,
        'Sleep Problems': 0.6,
        'Back Pain': 0.5,
        'Fatigue': 0.6
    },
    'Osteoporosis': {
        'Back Pain': 0.8,
        'Loss of Height': 0.7,
        'Stooped Posture': 0.6,
        'Bone Fractures': 0.9,
        'Weak Grip Strength': 0.5
    },
    'Scoliosis': {
        'Uneven Shoulders': 0.9,
        'Uneven Waist': 0.8,
        'One Hip Higher': 0.85,
        'Back Pain': 0.7,
        'Rib Prominence': 0.6
    },
    'Carpal Tunnel Syndrome': {
        'Hand Numbness': 0.95,
        'Tingling': 0.9,
        'Weakness': 0.7,
        'Pain': 0.8,
        'Shock-like Sensations': 0.6
    },
    'Tendinitis': {
        'Pain': 0.95,
        'Tenderness': 0.9,
        'Mild Swelling': 0.7,
        'Stiffness': 0.6,
        'Weakness': 0.5
    },
    'Bursitis': {
        'Joint Pain': 0.95,
        'Swelling': 0.8,
        'Redness': 0.7,
        'Stiffness': 0.6,
        'Warmth in Area': 0.7
    },
    'Sciatica': {
        'Leg Pain': 0.95,
        'Lower Back Pain': 0.8,
        'Hip Pain': 0.7,
        'Numbness': 0.7,
        'Weakness': 0.6
    },
    'Hemorrhoids': {
        'Rectal Bleeding': 0.9,
        'Itching': 0.85,
        'Pain': 0.8,
        'Swelling': 0.7,
        'Lumps': 0.8
    },
    'Diverticulitis': {
        'Abdominal Pain': 0.95,
        'Fever': 0.8,
        'Nausea': 0.7,
        'Bloating': 0.6,
        'Constipation': 0.6
    },
    'Gallstones': {
        'Abdominal Pain': 0.95,
        'Back Pain': 0.7,
        'Nausea': 0.8,
        'Vomiting': 0.7,
        'Bloating': 0.6
    },
    'Pancreatitis': {
        'Upper Abdominal Pain': 0.95,
        'Back Pain': 0.8,
        'Nausea': 0.85,
        'Vomiting': 0.8,
        'Tenderness': 0.7
    },
    'Cirrhosis': {
        'Fatigue': 0.9,
        'Easy Bruising': 0.8,
        'Jaundice': 0.85,
        'Itchy Skin': 0.7,
        'Swelling in Legs': 0.75
    },
    'Endometriosis': {
        'Pelvic Pain': 0.95,
        'Painful Periods': 0.9,
        'Pain During Sex': 0.8,
        'Infertility': 0.7,
        'Heavy Periods': 0.6
    },
    'Polycystic Ovary Syndrome': {
        'Irregular Periods': 0.9,
        'Excess Hair Growth': 0.8,
        'Acne': 0.7,
        'Weight Gain': 0.8,
        'Thinning Hair': 0.6
    },
    'Uterine Fibroids': {
        'Heavy Periods': 0.9,
        'Pelvic Pressure': 0.8,
        'Frequent Urination': 0.7,
        'Backache': 0.6,
        'Leg Pains': 0.5
    },
    'Menopause': {
        'Hot Flashes': 0.95,
        'Night Sweats': 0.9,
        'Mood Changes': 0.8,
        'Vaginal Dryness': 0.7,
        'Sleep Problems': 0.7
    },
    'Premenstrual Syndrome': {
        'Mood Swings': 0.9,
        'Bloating': 0.85,
        'Headache': 0.7,
        'Breast Tenderness': 0.8,
        'Fatigue': 0.75
    },
    'Erectile Dysfunction': {
        'Trouble Getting Erection': 1.0,
        'Trouble Maintaining Erection': 0.9,
        'Reduced Sexual Desire': 0.7,
        'Stress': 0.6
    },
    'Benign Prostatic Hyperplasia': {
        'Frequent Urination': 0.95,
        'Weak Stream': 0.9,
        'Urgency': 0.8,
        'Nocturia': 0.85,
        'Incomplete Emptying': 0.7
    },
    'Prostatitis': {
        'Painful Urination': 0.95,
        'Pelvic Pain': 0.9,
        'Frequent Urination': 0.8,
        'Blood in Urine': 0.6,
        'Painful Ejaculation': 0.7
    },
    'Testicular Torsion': {
        'Severe Testicular Pain': 0.95,
        'Swelling': 0.9,
        'Abdominal Pain': 0.7,
        'Nausea': 0.8,
        'Vomiting': 0.7
    },
    'Cataracts': {
        'Cloudy Vision': 0.95,
        'Difficulty Seeing at Night': 0.9,
        'Sensitivity to Light': 0.8,
        'Halos Around Lights': 0.7,
        'Frequent Prescription Changes': 0.6
    },
    'Glaucoma': {
        'Vision Loss': 0.9,
        'Eye Pain': 0.8,
        'Headache': 0.7,
        'Nausea': 0.6,
        'Halos Around Lights': 0.7
    },
    'Macular Degeneration': {
        'Blurred Vision': 0.9,
        'Dark Areas': 0.8,
        'Distorted Vision': 0.7,
        'Difficulty Recognizing Faces': 0.6,
        'Need for Brighter Light': 0.7
    },
    'Tinnitus': {
        'Ringing in Ears': 0.95,
        'Buzzing': 0.8,
        'Hissing': 0.7,
        'Roaring': 0.6,
        'Clicking': 0.5
    },
    'Hearing Loss': {
        'Difficulty Understanding Words': 0.9,
        'Muffled Speech': 0.8,
        'Withdrawal from Conversations': 0.7,
        'Turning Up Volume': 0.85,
        'Tinnitus': 0.6
    },
    'Vertigo': {
        'Spinning Sensation': 0.95,
        'Loss of Balance': 0.9,
        'Nausea': 0.8,
        'Vomiting': 0.7,
        'Nystagmus': 0.6
    },
    'Meniere\'s Disease': {
        'Vertigo': 0.95,
        'Hearing Loss': 0.8,
        'Tinnitus': 0.85,
        'Ear Pressure': 0.7,
        'Nausea': 0.8
    },
    'Anxiety Disorder': {
        'Excessive Worry': 0.95,
        'Restlessness': 0.9,
        'Fatigue': 0.8,
        'Difficulty Concentrating': 0.7,
        'Irritability': 0.8
    },
    'Depression': {
        'Persistent Sadness': 0.95,
        'Loss of Interest': 0.9,
        'Fatigue': 0.85,
        'Changes in Appetite': 0.7,
        'Sleep Problems': 0.8
    },
    'Bipolar Disorder': {
        'Mood Swings': 0.95,
        'Increased Energy': 0.8,
        'Racing Thoughts': 0.7,
        'Depressive Episodes': 0.9,
        'Risk-taking Behavior': 0.6
    },
    'Schizophrenia': {
        'Hallucinations': 0.9,
        'Delusions': 0.95,
        'Disorganized Thinking': 0.8,
        'Lack of Motivation': 0.7,
        'Social Withdrawal': 0.8
    },
    'Obsessive-Compulsive Disorder': {
        'Obsessions': 0.95,
        'Compulsions': 0.9,
        'Anxiety': 0.8,
        'Repetitive Behaviors': 0.85,
        'Fear of Contamination': 0.7
    },
    'Post-Traumatic Stress Disorder': {
        'Flashbacks': 0.9,
        'Nightmares': 0.85,
        'Avoidance': 0.8,
        'Hypervigilance': 0.75,
        'Negative Thoughts': 0.7
    },
    'Attention Deficit Hyperactivity Disorder': {
        'Inattention': 0.9,
        'Hyperactivity': 0.85,
        'Impulsivity': 0.8,
        'Disorganization': 0.7,
        'Difficulty Focusing': 0.9
    },
    'Autism Spectrum Disorder': {
        'Social Challenges': 0.9,
        'Repetitive Behaviors': 0.85,
        'Communication Difficulties': 0.8,
        'Sensory Sensitivities': 0.7,
        'Fixed Interests': 0.6
    },
    'Eating Disorder': {
        'Extreme Weight Loss': 0.8,
        'Preoccupation with Food': 0.9,
        'Body Image Distortion': 0.85,
        'Binge Eating': 0.7,
        'Purging': 0.6
    },
    'Insomnia': {
        'Difficulty Falling Asleep': 0.95,
        'Waking Up During Night': 0.9,
        'Daytime Sleepiness': 0.8,
        'Irritability': 0.7,
        'Difficulty Concentrating': 0.8
    },
    'Narcolepsy': {
        'Excessive Daytime Sleepiness': 0.95,
        'Sudden Loss of Muscle Tone': 0.8,
        'Sleep Paralysis': 0.7,
        'Hallucinations': 0.6,
        'Disrupted Nighttime Sleep': 0.7
    },
    'Restless Legs Syndrome': {
        'Uncomfortable Leg Sensations': 0.95,
        'Urge to Move Legs': 0.9,
        'Worsening at Night': 0.85,
        'Sleep Disturbance': 0.8,
        'Involuntary Movements': 0.7
    },
    'Seasonal Affective Disorder': {
        'Depression': 0.9,
        'Low Energy': 0.85,
        'Sleep Problems': 0.8,
        'Weight Gain': 0.7,
        'Social Withdrawal': 0.6
    },
    'Social Anxiety Disorder': {
        'Fear of Social Situations': 0.95,
        'Avoidance': 0.9,
        'Physical Symptoms of Anxiety': 0.8,
        'Excessive Self-Consciousness': 0.85,
        'Difficulty Speaking': 0.7
    },
    'Panic Disorder': {
        'Panic Attacks': 0.95,
        'Fear of Losing Control': 0.9,
        'Rapid Heartbeat': 0.8,
        'Sweating': 0.7,
        'Trembling': 0.7
    },
    'Phobias': {
        'Irrational Fear': 0.95,
        'Avoidance': 0.9,
        'Anxiety': 0.85,
        'Physical Symptoms of Fear': 0.7,
        'Distress': 0.8
    }
};

class EnhancedSymptomChecker {
    constructor(symptomMap, diseaseRelations) {
        this.symptomMap = symptomMap;
        this.diseaseRelations = diseaseRelations;
        this.symptoms = Object.keys(symptomMap);
        
        // Enhanced contextual symptom mapping with weights
        this.contextualSymptoms = [
            { 
                keywords: ['hurt', 'pain', 'ache', 'sore'], 
                category: [
                    { symptom: 'muscle pain', weight: 0.8 },
                    { symptom: 'joint pain', weight: 0.7 },
                    { symptom: 'headache', weight: 0.9 },
                    { symptom: 'stomach pain', weight: 0.8 },
                    { symptom: 'back pain', weight: 0.7 },
                    { symptom: 'ear pain', weight: 0.6 },
                    { symptom: 'chest pain', weight: 0.5 }
                ] 
            },
            { 
                keywords: ['fever', 'temperature', 'hot'], 
                category: [
                    { symptom: 'fever', weight: 0.95 },
                    { symptom: 'infection', weight: 0.7 },
                    { symptom: 'flu', weight: 0.8 },
                    { symptom: 'heat stroke', weight: 0.6 },
                    { symptom: 'viral infection', weight: 0.7 }
                ]
            },
            { 
                keywords: ['cough', 'hack', 'wheeze'], 
                category: [
                    { symptom: 'cold', weight: 0.8 },
                    { symptom: 'flu', weight: 0.7 },
                    { symptom: 'asthma', weight: 0.6 },
                    { symptom: 'bronchitis', weight: 0.5 },
                    { symptom: 'pneumonia', weight: 0.4 }
                ]
            },
            { 
                keywords: ['nose', 'sneeze', 'congestion'], 
                category: [
                    { symptom: 'allergies', weight: 0.9 },
                    { symptom: 'cold', weight: 0.8 },
                    { symptom: 'sinus infection', weight: 0.7 },
                    { symptom: 'rhinitis', weight: 0.6 }
                ]
            },
            { 
                keywords: ['throat', 'swallow', 'hoarse'], 
                category: [
                    { symptom: 'sore throat', weight: 0.9 },
                    { symptom: 'strep throat', weight: 0.7 },
                    { symptom: 'laryngitis', weight: 0.6 },
                    { symptom: 'tonsillitis', weight: 0.5 }
                ]
            },
            { 
                keywords: ['dizzy', 'vertigo', 'lightheaded'], 
                category: [
                    { symptom: 'vertigo', weight: 0.9 },
                    { symptom: 'low blood pressure', weight: 0.7 },
                    { symptom: 'anemia', weight: 0.6 },
                    { symptom: 'dehydration', weight: 0.5 }
                ]
            },
            { 
                keywords: ['tired', 'fatigue', 'exhausted'], 
                category: [
                    { symptom: 'chronic fatigue', weight: 0.8 },
                    { symptom: 'anemia', weight: 0.7 },
                    { symptom: 'depression', weight: 0.6 },
                    { symptom: 'sleep disorder', weight: 0.5 },
                    { symptom: 'hypothyroidism', weight: 0.4 }
                ]
            },
            { 
                keywords: ['sleep', 'insomnia', 'restless'], 
                category: [
                    { symptom: 'insomnia', weight: 0.9 },
                    { symptom: 'sleep apnea', weight: 0.7 },
                    { symptom: 'restless leg syndrome', weight: 0.6 },
                    { symptom: 'anxiety', weight: 0.5 }
                ]
            },
            { 
                keywords: ['nausea', 'vomit', 'queasy'], 
                category: [
                    { symptom: 'food poisoning', weight: 0.8 },
                    { symptom: 'migraine', weight: 0.7 },
                    { symptom: 'morning sickness', weight: 0.6 },
                    { symptom: 'gastroenteritis', weight: 0.5 }
                ]
            },
            { 
                keywords: ['diarrhea', 'loose stool'], 
                category: [
                    { symptom: 'food poisoning', weight: 0.8 },
                    { symptom: 'irritable bowel syndrome', weight: 0.7 },
                    { symptom: 'gastroenteritis', weight: 0.6 },
                    { symptom: 'lactose intolerance', weight: 0.5 }
                ]
            },
            { 
                keywords: ['constipation', 'bowel'], 
                category: [
                    { symptom: 'constipation', weight: 0.9 },
                    { symptom: 'irritable bowel syndrome', weight: 0.7 },
                    { symptom: 'dehydration', weight: 0.6 },
                    { symptom: 'hypothyroidism', weight: 0.5 }
                ]
            },
            { 
                keywords: ['heart', 'palpitation', 'pounding'], 
                category: [
                    { symptom: 'arrhythmia', weight: 0.8 },
                    { symptom: 'anxiety', weight: 0.7 },
                    { symptom: 'high blood pressure', weight: 0.6 },
                    { symptom: 'anemia', weight: 0.5 }
                ]
            },
            { 
                keywords: ['breath', 'shortness', 'gasp'], 
                category: [
                    { symptom: 'asthma', weight: 0.8 },
                    { symptom: 'anxiety', weight: 0.7 },
                    { symptom: 'pneumonia', weight: 0.6 },
                    { symptom: 'COPD', weight: 0.5 }
                ]
            },
            { 
                keywords: ['rash', 'hives', 'itchy'], 
                category: [
                    { symptom: 'allergic reaction', weight: 0.9 },
                    { symptom: 'eczema', weight: 0.7 },
                    { symptom: 'contact dermatitis', weight: 0.6 },
                    { symptom: 'psoriasis', weight: 0.5 }
                ]
            },
            { 
                keywords: ['swell', 'swelling', 'puffy'], 
                category: [
                    { symptom: 'edema', weight: 0.8 },
                    { symptom: 'allergic reaction', weight: 0.7 },
                    { symptom: 'infection', weight: 0.6 },
                    { symptom: 'injury', weight: 0.5 }
                ]
            },
            { 
                keywords: ['vision', 'blurry', 'double'], 
                category: [
                    { symptom: 'migraine', weight: 0.7 },
                    { symptom: 'diabetes', weight: 0.6 },
                    { symptom: 'cataracts', weight: 0.5 },
                    { symptom: 'glaucoma', weight: 0.4 }
                ]
            },
            { 
                keywords: ['ear', 'ringing', 'hearing'], 
                category: [
                    { symptom: 'ear infection', weight: 0.8 },
                    { symptom: 'tinnitus', weight: 0.7 },
                    { symptom: 'swimmers ear', weight: 0.6 },
                    { symptom: 'Menieres disease', weight: 0.5 }
                ]
            },
            { 
                keywords: ['urine', 'pee', 'bladder'], 
                category: [
                    { symptom: 'UTI', weight: 0.9 },
                    { symptom: 'kidney stones', weight: 0.7 },
                    { symptom: 'diabetes', weight: 0.6 },
                    { symptom: 'prostate issues', weight: 0.5 }
                ]
            },
            { 
                keywords: ['depress', 'sad', 'hopeless'], 
                category: [
                    { symptom: 'depression', weight: 0.9 },
                    { symptom: 'seasonal affective disorder', weight: 0.7 },
                    { symptom: 'bipolar disorder', weight: 0.6 },
                    { symptom: 'anxiety', weight: 0.5 }
                ]
            },
            { 
                keywords: ['anxious', 'worry', 'panic'], 
                category: [
                    { symptom: 'anxiety', weight: 0.9 },
                    { symptom: 'panic disorder', weight: 0.7 },
                    { symptom: 'PTSD', weight: 0.6 },
                    { symptom: 'OCD', weight: 0.5 }
                ]
            },
            { 
                keywords: ['memory', 'forget', 'dementia'], 
                category: [
                    { symptom: 'memory loss', weight: 0.8 },
                    { symptom: 'Alzheimers', weight: 0.7 },
                    { symptom: 'dementia', weight: 0.6 },
                    { symptom: 'concussion', weight: 0.5 }
                ]
            },
            { 
                keywords: ['balance', 'dizzy', 'unsteady'], 
                category: [
                    { symptom: 'vertigo', weight: 0.8 },
                    { symptom: 'inner ear infection', weight: 0.7 },
                    { symptom: 'neurological disorder', weight: 0.6 },
                    { symptom: 'stroke', weight: 0.5 }
                ]
            },
            { 
                keywords: ['joint', 'arthritis', 'stiff'], 
                category: [
                    { symptom: 'arthritis', weight: 0.9 },
                    { symptom: 'rheumatoid arthritis', weight: 0.8 },
                    { symptom: 'gout', weight: 0.7 },
                    { symptom: 'bursitis', weight: 0.6 }
                ]
            },
            { 
                keywords: ['muscle', 'cramp', 'spasm'], 
                category: [
                    { symptom: 'muscle strain', weight: 0.8 },
                    { symptom: 'electrolyte imbalance', weight: 0.7 },
                    { symptom: 'dehydration', weight: 0.6 },
                    { symptom: 'fibromyalgia', weight: 0.5 }
                ]
            },
            { 
                keywords: ['skin', 'dry', 'flaky'], 
                category: [
                    { symptom: 'eczema', weight: 0.8 },
                    { symptom: 'psoriasis', weight: 0.7 },
                    { symptom: 'dermatitis', weight: 0.6 },
                    { symptom: 'dehydration', weight: 0.5 }
                ]
            },
            { 
                keywords: ['hair', 'bald', 'thinning'], 
                category: [
                    { symptom: 'alopecia', weight: 0.8 },
                    { symptom: 'thyroid disorder', weight: 0.7 },
                    { symptom: 'nutritional deficiency', weight: 0.6 },
                    { symptom: 'stress', weight: 0.5 }
                ]
            },
            { 
                keywords: ['weight', 'gain', 'loss'], 
                category: [
                    { symptom: 'thyroid disorder', weight: 0.7 },
                    { symptom: 'diabetes', weight: 0.6 },
                    { symptom: 'eating disorder', weight: 0.5 },
                    { symptom: 'metabolic disorder', weight: 0.4 }
                ]
            },
            { 
                keywords: ['appetite', 'hunger', 'craving'], 
                category: [
                    { symptom: 'eating disorder', weight: 0.7 },
                    { symptom: 'diabetes', weight: 0.6 },
                    { symptom: 'depression', weight: 0.5 },
                    { symptom: 'pregnancy', weight: 0.4 }
                ]
            },
            { 
                keywords: ['mouth', 'tongue', 'saliva'], 
                category: [
                    { symptom: 'oral thrush', weight: 0.8 },
                    { symptom: 'dehydration', weight: 0.7 },
                    { symptom: 'vitamin deficiency', weight: 0.6 },
                    { symptom: 'acid reflux', weight: 0.5 }
                ]
            },
            { 
                keywords: ['teeth', 'tooth', 'gum'], 
                category: [
                    { symptom: 'tooth decay', weight: 0.9 },
                    { symptom: 'gum disease', weight: 0.8 },
                    { symptom: 'abscess', weight: 0.7 },
                    { symptom: 'bruxism', weight: 0.6 }
                ]
            },
            { 
                keywords: ['hand', 'finger', 'wrist'], 
                category: [
                    { symptom: 'carpal tunnel', weight: 0.8 },
                    { symptom: 'arthritis', weight: 0.7 },
                    { symptom: 'tendonitis', weight: 0.6 },
                    { symptom: 'Raynauds', weight: 0.5 }
                ]
            },
            { 
                keywords: ['foot', 'toe', 'heel'], 
                category: [
                    { symptom: 'plantar fasciitis', weight: 0.8 },
                    { symptom: 'gout', weight: 0.7 },
                    { symptom: 'athletes foot', weight: 0.6 },
                    { symptom: 'bunion', weight: 0.5 }
                ]
            },
            { 
                keywords: ['knee', 'patella', 'meniscus'], 
                category: [
                    { symptom: 'arthritis', weight: 0.8 },
                    { symptom: 'torn ligament', weight: 0.7 },
                    { symptom: 'bursitis', weight: 0.6 },
                    { symptom: 'tendonitis', weight: 0.5 }
                ]
            },
            { 
                keywords: ['shoulder', 'rotator', 'cuff'], 
                category: [
                    { symptom: 'rotator cuff injury', weight: 0.8 },
                    { symptom: 'frozen shoulder', weight: 0.7 },
                    { symptom: 'arthritis', weight: 0.6 },
                    { symptom: 'tendonitis', weight: 0.5 }
                ]
            },
            { 
                keywords: ['hip', 'pelvis', 'groin'], 
                category: [
                    { symptom: 'arthritis', weight: 0.8 },
                    { symptom: 'bursitis', weight: 0.7 },
                    { symptom: 'sciatica', weight: 0.6 },
                    { symptom: 'hip fracture', weight: 0.5 }
                ]
            },
            { 
                keywords: ['nerve', 'tingle', 'numb'], 
                category: [
                    { symptom: 'pinched nerve', weight: 0.8 },
                    { symptom: 'diabetic neuropathy', weight: 0.7 },
                    { symptom: 'multiple sclerosis', weight: 0.6 },
                    { symptom: 'carpal tunnel', weight: 0.5 }
                ]
            },
            { 
                keywords: ['blood', 'bleed', 'clot'], 
                category: [
                    { symptom: 'anemia', weight: 0.8 },
                    { symptom: 'hemophilia', weight: 0.7 },
                    { symptom: 'clotting disorder', weight: 0.6 },
                    { symptom: 'internal bleeding', weight: 0.5 }
                ]
            },
            { 
                keywords: ['lymph', 'node', 'gland'], 
                category: [
                    { symptom: 'infection', weight: 0.8 },
                    { symptom: 'mononucleosis', weight: 0.7 },
                    { symptom: 'lymphoma', weight: 0.6 },
                    { symptom: 'autoimmune disorder', weight: 0.5 }
                ]
            },
            { 
                keywords: ['bone', 'fracture', 'break'], 
                category: [
                    { symptom: 'fracture', weight: 0.9 },
                    { symptom: 'osteoporosis', weight: 0.7 },
                    { symptom: 'bone infection', weight: 0.6 },
                    { symptom: 'bone cancer', weight: 0.5 }
                ]
            },
            { 
                keywords: ['menstrual', 'period', 'pms'], 
                category: [
                    { symptom: 'PMS', weight: 0.8 },
                    { symptom: 'endometriosis', weight: 0.7 },
                    { symptom: 'PCOS', weight: 0.6 },
                    { symptom: 'menopause', weight: 0.5 }
                ]
            },
            { 
                keywords: ['pregnant', 'pregnancy', 'gestation'], 
                category: [
                    { symptom: 'morning sickness', weight: 0.8 },
                    { symptom: 'preeclampsia', weight: 0.7 },
                    { symptom: 'gestational diabetes', weight: 0.6 },
                    { symptom: 'round ligament pain', weight: 0.5 }
                ]
            },
            { 
                keywords: ['sexual', 'libido', 'erectile'], 
                category: [
                    { symptom: 'erectile dysfunction', weight: 0.8 },
                    { symptom: 'low testosterone', weight: 0.7 },
                    { symptom: 'hormonal imbalance', weight: 0.6 },
                    { symptom: 'depression', weight: 0.5 }
                ]
            },
            { 
                keywords: ['allergy', 'allergic', 'histamine'], 
                category: [
                    { symptom: 'hay fever', weight: 0.8 },
                    { symptom: 'food allergy', weight: 0.7 },
                    { symptom: 'anaphylaxis', weight: 0.6 },
                    { symptom: 'contact dermatitis', weight: 0.5 }
                ]
            },
            { 
                keywords: ['immune', 'autoimmune', 'lupus'], 
                category: [
                    { symptom: 'lupus', weight: 0.8 },
                    { symptom: 'rheumatoid arthritis', weight: 0.7 },
                    { symptom: 'celiac disease', weight: 0.6 },
                    { symptom: 'multiple sclerosis', weight: 0.5 }
                ]
            },
            { 
                keywords: ['hormone', 'endocrine', 'thyroid'], 
                category: [
                    { symptom: 'hypothyroidism', weight: 0.8 },
                    { symptom: 'hyperthyroidism', weight: 0.7 },
                    { symptom: 'diabetes', weight: 0.6 },
                    { symptom: 'PCOS', weight: 0.5 }
                ]
            },
            { 
                keywords: ['diabetes', 'blood sugar', 'glucose'], 
                category: [
                    { symptom: 'type 1 diabetes', weight: 0.8 },
                    { symptom: 'type 2 diabetes', weight: 0.7 },
                    { symptom: 'prediabetes', weight: 0.6 },
                    { symptom: 'gestational diabetes', weight: 0.5 }
                ]
            },
            { 
                keywords: ['cholesterol', 'lipid', 'triglyceride'], 
                category: [
                    { symptom: 'high cholesterol', weight: 0.9 },
                    { symptom: 'heart disease', weight: 0.7 },
                    { symptom: 'metabolic syndrome', weight: 0.6 },
                    { symptom: 'atherosclerosis', weight: 0.5 }
                ]
            },
            { 
                keywords: ['blood pressure', 'hypertension', 'hypotension'], 
                category: [
                    { symptom: 'high blood pressure', weight: 0.9 },
                    { symptom: 'low blood pressure', weight: 0.8 },
                    { symptom: 'heart disease', weight: 0.7 },
                    { symptom: 'kidney disease', weight: 0.6 }
                ]
            },
            { 
                keywords: ['heartburn', 'acid', 'reflux'], 
                category: [
                    { symptom: 'GERD', weight: 0.9 },
                    { symptom: 'acid reflux', weight: 0.8 },
                    { symptom: 'hiatal hernia', weight: 0.7 },
                    { symptom: 'ulcer', weight: 0.6 }
                ]
            },
            { 
                keywords: ['ulcer', 'peptic', 'duodenal'], 
                category: [
                    { symptom: 'stomach ulcer', weight: 0.9 },
                    { symptom: 'duodenal ulcer', weight: 0.8 },
                    { symptom: 'H. pylori infection', weight: 0.7 },
                    { symptom: 'gastritis', weight: 0.6 }
                ]
            },
            { 
                keywords: ['liver', 'hepatic', 'jaundice'], 
                category: [
                    { symptom: 'hepatitis', weight: 0.8 },
                    { symptom: 'cirrhosis', weight: 0.7 },
                    { symptom: 'fatty liver', weight: 0.6 },
                    { symptom: 'liver failure', weight: 0.5 }
                ]
            },
            { 
                keywords: ['kidney', 'renal', 'nephritis'], 
                category: [
                    { symptom: 'kidney stones', weight: 0.8 },
                    { symptom: 'UTI', weight: 0.7 },
                    { symptom: 'kidney infection', weight: 0.6 },
                    { symptom: 'kidney failure', weight: 0.5 }
                ]
            },
            { 
                keywords: ['bladder', 'cystitis', 'urinary'], 
                category: [
                    { symptom: 'UTI', weight: 0.9 },
                    { symptom: 'interstitial cystitis', weight: 0.7 },
                    { symptom: 'overactive bladder', weight: 0.6 },
                    { symptom: 'bladder infection', weight: 0.5 }
                ]
            },
            { 
                keywords: ['prostate', 'BPH', 'prostatitis'], 
                category: [
                    { symptom: 'enlarged prostate', weight: 0.8 },
                    { symptom: 'prostatitis', weight: 0.7 },
                    { symptom: 'prostate cancer', weight: 0.6 },
                    { symptom: 'urinary obstruction', weight: 0.5 }
                ]
            },
            { 
                keywords: ['testicle', 'testicular', 'scrotum'], 
                category: [
                    { symptom: 'testicular torsion', weight: 0.8 },
                    { symptom: 'epididymitis', weight: 0.7 },
                    { symptom: 'varicocele', weight: 0.6 },
                    { symptom: 'testicular cancer', weight: 0.5 }
                ]
            },
            { 
                keywords: ['ovary', 'ovarian', 'fallopian'], 
                category: [
                    { symptom: 'ovarian cyst', weight: 0.8 },
                    { symptom: 'PCOS', weight: 0.7 },
                    { symptom: 'endometriosis', weight: 0.6 },
                    { symptom: 'ovarian cancer', weight: 0.5 }
                ]
            },
            { 
                keywords: ['breast', 'mammary', 'nipple'], 
                category: [
                    { symptom: 'mastitis', weight: 0.8 },
                    { symptom: 'fibrocystic breasts', weight: 0.7 },
                    { symptom: 'breast cancer', weight: 0.6 },
                    { symptom: 'gynecomastia', weight: 0.5 }
                ]
            },
            { 
                keywords: ['lung', 'pulmonary', 'respiratory'], 
                category: [
                    { symptom: 'asthma', weight: 0.8 },
                    { symptom: 'COPD', weight: 0.7 },
                    { symptom: 'pneumonia', weight: 0.6 },
                    { symptom: 'lung cancer', weight: 0.5 }
                ]
            },
            { 
                keywords: ['brain', 'neurological', 'cerebral'], 
                category: [
                    { symptom: 'migraine', weight: 0.8 },
                    { symptom: 'concussion', weight: 0.7 },
                    { symptom: 'stroke', weight: 0.6 },
                    { symptom: 'brain tumor', weight: 0.5 }
                ]
            },
            { 
                keywords: ['spine', 'vertebra', 'disc'], 
                category: [
                    { symptom: 'herniated disc', weight: 0.8 },
                    { symptom: 'sciatica', weight: 0.7 },
                    { symptom: 'spinal stenosis', weight: 0.6 },
                    { symptom: 'scoliosis', weight: 0.5 }
                ]
            },
            { 
                keywords: ['seizure', 'convulsion', 'epilepsy'], 
                category: [
                    { symptom: 'epilepsy', weight: 0.9 },
                    { symptom: 'febrile seizure', weight: 0.7 },
                    { symptom: 'brain injury', weight: 0.6 },
                    { symptom: 'stroke', weight: 0.5 }
                ]
            },
            { 
                keywords: ['stroke', 'cerebrovascular', 'paralysis'], 
                category: [
                    { symptom: 'stroke', weight: 0.9 },
                    { symptom: 'TIA', weight: 0.8 },
                    { symptom: 'aneurysm', weight: 0.7 },
                    { symptom: 'brain hemorrhage', weight: 0.6 }
                ]
            },
            { 
                keywords: ['cancer', 'tumor', 'malignant'], 
                category: [
                    { symptom: 'cancer', weight: 0.9 },
                    { symptom: 'benign tumor', weight: 0.7 },
                    { symptom: 'metastasis', weight: 0.6 },
                    { symptom: 'lymphoma', weight: 0.5 }
                ]
            },
            { 
                keywords: ['infection', 'bacterial', 'viral'], 
                category: [
                    { symptom: 'bacterial infection', weight: 0.8 },
                    { symptom: 'viral infection', weight: 0.8 },
                    { symptom: 'sepsis', weight: 0.7 },
                    { symptom: 'fungal infection', weight: 0.6 }
                ]
            },
            { 
                keywords: ['flu', 'influenza', 'chills'], 
                category: [
                    { symptom: 'influenza', weight: 0.9 },
                    { symptom: 'common cold', weight: 0.7 },
                    { symptom: 'viral infection', weight: 0.6 },
                    { symptom: 'pneumonia', weight: 0.5 }
                ]
            },
            { 
                keywords: ['cold', 'rhinovirus', 'sniffle'], 
                category: [
                    { symptom: 'common cold', weight: 0.9 },
                    { symptom: 'sinus infection', weight: 0.7 },
                    { symptom: 'allergies', weight: 0.6 },
                    { symptom: 'flu', weight: 0.5 }
                ]
            },
            { 
                keywords: ['covid', 'coronavirus', 'sars'], 
                category: [
                    { symptom: 'COVID-19', weight: 0.9 },
                    { symptom: 'pneumonia', weight: 0.7 },
                    { symptom: 'respiratory infection', weight: 0.6 },
                    { symptom: 'long COVID', weight: 0.5 }
                ]
            },
            { 
                keywords: ['mono', 'mononucleosis', 'kissing disease'], 
                category: [
                    { symptom: 'mononucleosis', weight: 0.9 },
                    { symptom: 'viral infection', weight: 0.7 },
                    { symptom: 'fatigue', weight: 0.6 },
                    { symptom: 'sore throat', weight: 0.5 }
                ]
            },
            { 
                keywords: ['strep', 'streptococcus', 'sore throat'], 
                category: [
                    { symptom: 'strep throat', weight: 0.9 },
                    { symptom: 'tonsillitis', weight: 0.7 },
                    { symptom: 'scarlet fever', weight: 0.6 },
                    { symptom: 'rheumatic fever', weight: 0.5 }
                ]
            },
            { 
                keywords: ['mrsa', 'staph', 'staphylococcus'], 
                category: [
                    { symptom: 'MRSA infection', weight: 0.9 },
                    { symptom: 'staph infection', weight: 0.8 },
                    { symptom: 'skin infection', weight: 0.7 },
                    { symptom: 'abscess', weight: 0.6 }
                ]
            },
            { 
                keywords: ['lyme', 'tick', 'bullseye'], 
                category: [
                    { symptom: 'Lyme disease', weight: 0.9 },
                    { symptom: 'tick-borne illness', weight: 0.7 },
                    { symptom: 'arthritis', weight: 0.6 },
                    { symptom: 'neurological symptoms', weight: 0.5 }
                ]
            },
            { 
                keywords: ['food poisoning', 'salmonella', 'e coli'], 
                category: [
                    { symptom: 'food poisoning', weight: 0.9 },
                    { symptom: 'gastroenteritis', weight: 0.8 },
                    { symptom: 'dehydration', weight: 0.7 },
                    { symptom: 'bacterial infection', weight: 0.6 }
                ]
            },
            { 
                keywords: ['dehydration', 'thirst', 'dry mouth'], 
                category: [
                    { symptom: 'dehydration', weight: 0.9 },
                    { symptom: 'heat exhaustion', weight: 0.8 },
                    { symptom: 'diabetes', weight: 0.7 },
                    { symptom: 'kidney stones', weight: 0.6 }
                ]
            },
            { 
                keywords: ['heat', 'sun', 'overheating'], 
                category: [
                    { symptom: 'heat exhaustion', weight: 0.8 },
                    { symptom: 'heat stroke', weight: 0.7 },
                    { symptom: 'dehydration', weight: 0.6 },
                    { symptom: 'sunburn', weight: 0.5 }
                ]
            },
            { 
                keywords: ['cold exposure', 'frostbite', 'hypothermia'], 
                category: [
                    { symptom: 'frostbite', weight: 0.8 },
                    { symptom: 'hypothermia', weight: 0.7 },
                    { symptom: 'cold injury', weight: 0.6 },
                    { symptom: 'nerve damage', weight: 0.5 }
                ]
            },
            { 
                keywords: ['allergic reaction', 'anaphylaxis', 'hives'], 
                category: [
                    { symptom: 'anaphylaxis', weight: 0.9 },
                    { symptom: 'allergic reaction', weight: 0.8 },
                    { symptom: 'hives', weight: 0.7 },
                    { symptom: 'swelling', weight: 0.6 }
                ]
            },
            { 
                keywords: ['poison', 'toxin', 'overdose'], 
                category: [
                    { symptom: 'poisoning', weight: 0.9 },
                    { symptom: 'drug overdose', weight: 0.8 },
                    { symptom: 'toxic exposure', weight: 0.7 },
                    { symptom: 'liver damage', weight: 0.6 }
                ]
            },
            { 
                keywords: ['drug', 'medication', 'side effect'], 
                category: [
                    { symptom: 'drug reaction', weight: 0.8 },
                    { symptom: 'side effects', weight: 0.7 },
                    { symptom: 'allergic reaction', weight: 0.6 },
                    { symptom: 'toxicity', weight: 0.5 }
                ]
            },
            { 
                keywords: ['alcohol', 'hangover', 'intoxication'], 
                category: [
                    { symptom: 'alcohol poisoning', weight: 0.8 },
                    { symptom: 'hangover', weight: 0.7 },
                    { symptom: 'liver damage', weight: 0.6 },
                    { symptom: 'dehydration', weight: 0.5 }
                ]
            },
            { 
                keywords: ['smoking', 'tobacco', 'nicotine'], 
                category: [
                    { symptom: 'COPD', weight: 0.8 },
                    { symptom: 'lung cancer', weight: 0.7 },
                    { symptom: 'emphysema', weight: 0.6 },
                    { symptom: 'heart disease', weight: 0.5 }
                ]
            },
            { 
                keywords: ['vape', 'e-cigarette', 'juul'], 
                category: [
                    { symptom: 'vaping illness', weight: 0.8 },
                    { symptom: 'lung irritation', weight: 0.7 },
                    { symptom: 'nicotine addiction', weight: 0.6 },
                    { symptom: 'respiratory issues', weight: 0.5 }
                ]
            },
            { 
                keywords: ['addiction', 'dependence', 'withdrawal'], 
                category: [
                    { symptom: 'substance abuse', weight: 0.8 },
                    { symptom: 'withdrawal', weight: 0.7 },
                    { symptom: 'addiction', weight: 0.6 },
                    { symptom: 'mental health disorder', weight: 0.5 }
                ]
            },
            { 
                keywords: ['mental health', 'psychiatric', 'therapy'], 
                category: [
                    { symptom: 'depression', weight: 0.8 },
                    { symptom: 'anxiety', weight: 0.7 },
                    { symptom: 'bipolar disorder', weight: 0.6 },
                    { symptom: 'PTSD', weight: 0.5 }
                ]
            },
            { 
                keywords: ['stress', 'overwhelmed', 'burnout'], 
                category: [
                    { symptom: 'stress', weight: 0.9 },
                    { symptom: 'anxiety', weight: 0.8 },
                    { symptom: 'burnout', weight: 0.7 },
                    { symptom: 'high blood pressure', weight: 0.6 }
                ]
            },
            { 
                keywords: ['trauma', 'PTSD', 'flashback'], 
                category: [
                    { symptom: 'PTSD', weight: 0.9 },
                    { symptom: 'anxiety', weight: 0.8 },
                    { symptom: 'depression', weight: 0.7 },
                    { symptom: 'nightmares', weight: 0.6 }
                ]
            },
            { 
                keywords: ['eating disorder', 'anorexia', 'bulimia'], 
                category: [
                    { symptom: 'anorexia', weight: 0.8 },
                    { symptom: 'bulimia', weight: 0.7 },
                    { symptom: 'binge eating disorder', weight: 0.6 },
                    { symptom: 'malnutrition', weight: 0.5 }
                ]
            },
            { 
                keywords: ['autism', 'ASD', 'spectrum'], 
                category: [
                    { symptom: 'autism spectrum disorder', weight: 0.9 },
                    { symptom: 'sensory processing disorder', weight: 0.7 },
                    { symptom: 'social anxiety', weight: 0.6 },
                    { symptom: 'developmental delay', weight: 0.5 }
                ]
            },
            { 
                keywords: ['ADHD', 'attention', 'hyperactive'], 
                category: [
                    { symptom: 'ADHD', weight: 0.9 },
                    { symptom: 'attention disorder', weight: 0.7 },
                    { symptom: 'impulsivity', weight: 0.6 },
                    { symptom: 'learning disability', weight: 0.5 }
                ]
            },
            { 
                keywords: ['OCD', 'compulsive', 'obsessive'], 
                category: [
                    { symptom: 'OCD', weight: 0.9 },
                    { symptom: 'anxiety', weight: 0.7 },
                    { symptom: 'compulsive behavior', weight: 0.6 },
                    { symptom: 'perfectionism', weight: 0.5 }
                ]
            },
            { 
                keywords: ['bipolar', 'manic', 'depressive'], 
                category: [
                    { symptom: 'bipolar disorder', weight: 0.9 },
                    { symptom: 'mood swings', weight: 0.7 },
                    { symptom: 'depression', weight: 0.6 },
                    { symptom: 'mania', weight: 0.5 }
                ]
            },
            { 
                keywords: ['schizophrenia', 'psychosis', 'hallucination'], 
                category: [
                    { symptom: 'schizophrenia', weight: 0.9 },
                    { symptom: 'psychotic episode', weight: 0.7 },
                    { symptom: 'hallucinations', weight: 0.6 },
                    { symptom: 'delusions', weight: 0.5 }
                ]
            },
            { 
                keywords: ['dementia', 'Alzheimer', 'memory loss'], 
                category: [
                    { symptom: 'Alzheimers disease', weight: 0.9 },
                    { symptom: 'dementia', weight: 0.8 },
                    { symptom: 'memory loss', weight: 0.7 },
                    { symptom: 'cognitive decline', weight: 0.6 }
                ]
            },
            { 
                keywords: ['sleep apnea', 'snore', 'breathing stop'], 
                category: [
                    { symptom: 'sleep apnea', weight: 0.9 },
                    { symptom: 'obstructive sleep apnea', weight: 0.8 },
                    { symptom: 'snoring', weight: 0.7 },
                    { symptom: 'daytime fatigue', weight: 0.6 }
                ]
            },
            { 
                keywords: ['insomnia', 'cant sleep', 'sleepless'], 
                category: [
                    { symptom: 'insomnia', weight: 0.9 },
                    { symptom: 'sleep disorder', weight: 0.7 },
                    { symptom: 'anxiety', weight: 0.6 },
                    { symptom: 'depression', weight: 0.5 }
                ]
            },
            { 
                keywords: ['nightmare', 'night terror', 'bad dream'], 
                category: [
                    { symptom: 'night terrors', weight: 0.8 },
                    { symptom: 'PTSD', weight: 0.7 },
                    { symptom: 'sleep disorder', weight: 0.6 },
                    { symptom: 'anxiety', weight: 0.5 }
                ]
            },
            { 
                keywords: ['restless legs', 'RLS', 'leg discomfort'], 
                category: [
                    { symptom: 'restless leg syndrome', weight: 0.9 },
                    { symptom: 'sleep disorder', weight: 0.7 },
                    { symptom: 'nerve disorder', weight: 0.6 },
                    { symptom: 'iron deficiency', weight: 0.5 }
                ]
            },
            { 
                keywords: ['narcolepsy', 'sleep attack', 'daytime sleep'], 
                category: [
                    { symptom: 'narcolepsy', weight: 0.9 },
                    { symptom: 'sleep disorder', weight: 0.7 },
                    { symptom: 'excessive daytime sleepiness', weight: 0.6 },
                    { symptom: 'cataplexy', weight: 0.5 }
                ]
            },
            { 
                keywords: ['jet lag', 'time zone', 'travel fatigue'], 
                category: [
                    { symptom: 'jet lag', weight: 0.9 },
                    { symptom: 'sleep disruption', weight: 0.7 },
                    { symptom: 'fatigue', weight: 0.6 },
                    { symptom: 'circadian rhythm disorder', weight: 0.5 }
                ]
            },
            { 
                keywords: ['shift work', 'night shift', 'schedule change'], 
                category: [
                    { symptom: 'shift work disorder', weight: 0.8 },
                    { symptom: 'sleep deprivation', weight: 0.7 },
                    { symptom: 'fatigue', weight: 0.6 },
                    { symptom: 'circadian rhythm disruption', weight: 0.5 }
                ]
            },
            { 
                keywords: ['chronic fatigue', 'CFS', 'tired all the time'], 
                category: [
                    { symptom: 'chronic fatigue syndrome', weight: 0.9 },
                    { symptom: 'fibromyalgia', weight: 0.7 },
                    { symptom: 'autoimmune disorder', weight: 0.6 },
                    { symptom: 'depression', weight: 0.5 }
                ]
            },
            { 
                keywords: ['fibromyalgia', 'widespread pain', 'tender points'], 
                category: [
                    { symptom: 'fibromyalgia', weight: 0.9 },
                    { symptom: 'chronic pain', weight: 0.8 },
                    { symptom: 'fatigue', weight: 0.7 },
                    { symptom: 'sleep disorder', weight: 0.6 }
                ]
            },
            { 
                keywords: ['IBS', 'irritable bowel', 'bloating'], 
                category: [
                    { symptom: 'irritable bowel syndrome', weight: 0.9 },
                    { symptom: 'bloating', weight: 0.8 },
                    { symptom: 'abdominal pain', weight: 0.7 },
                    { symptom: 'digestive disorder', weight: 0.6 }
                ]
            },
            { 
                keywords: ['Crohns', 'colitis', 'inflammatory bowel'], 
                category: [
                    { symptom: 'Crohns disease', weight: 0.9 },
                    { symptom: 'ulcerative colitis', weight: 0.8 },
                    { symptom: 'IBD', weight: 0.7 },
                    { symptom: 'abdominal pain', weight: 0.6 }
                ]
            },
            { 
                keywords: ['celiac', 'gluten', 'wheat allergy'], 
                category: [
                    { symptom: 'celiac disease', weight: 0.9 },
                    { symptom: 'gluten intolerance', weight: 0.8 },
                    { symptom: 'digestive issues', weight: 0.7 },
                    { symptom: 'malabsorption', weight: 0.6 }
                ]
            },
            { 
                keywords: ['lactose', 'dairy', 'milk intolerance'], 
                category: [
                    { symptom: 'lactose intolerance', weight: 0.9 },
                    { symptom: 'digestive issues', weight: 0.8 },
                    { symptom: 'bloating', weight: 0.7 },
                    { symptom: 'diarrhea', weight: 0.6 }
                ]
            },
            { 
                keywords: ['GERD', 'acid reflux', 'heartburn'], 
                category: [
                    { symptom: 'GERD', weight: 0.9 },
                    { symptom: 'acid reflux', weight: 0.8 },
                    { symptom: 'esophagitis', weight: 0.7 },
                    { symptom: 'hiatal hernia', weight: 0.6 }
                ]
            },
            { 
                keywords: ['gallbladder', 'gallstone', 'biliary'], 
                category: [
                    { symptom: 'gallstones', weight: 0.9 },
                    { symptom: 'cholecystitis', weight: 0.8 },
                    { symptom: 'biliary colic', weight: 0.7 },
                    { symptom: 'digestive issues', weight: 0.6 }
                ]
            },
            { 
                keywords: ['pancreas', 'pancreatitis', 'pancreatic'], 
                category: [
                    { symptom: 'pancreatitis', weight: 0.9 },
                    { symptom: 'pancreatic insufficiency', weight: 0.7 },
                    { symptom: 'digestive issues', weight: 0.6 },
                    { symptom: 'diabetes', weight: 0.5 }
                ]
            },
            { 
                keywords: ['diverticulitis', 'diverticula', 'colon'], 
                category: [
                    { symptom: 'diverticulitis', weight: 0.9 },
                    { symptom: 'diverticulosis', weight: 0.7 },
                    { symptom: 'abdominal pain', weight: 0.6 },
                    { symptom: 'digestive issues', weight: 0.5 }
                ]
            },
            { 
                keywords: ['hemorrhoid', 'piles', 'rectal bleeding'], 
                category: [
                    { symptom: 'hemorrhoids', weight: 0.9 },
                    { symptom: 'rectal bleeding', weight: 0.7 },
                    { symptom: 'anal fissure', weight: 0.6 },
                    { symptom: 'constipation', weight: 0.5 }
                ]
            },
            { 
                keywords: ['anus', 'anal', 'rectal'], 
                category: [
                    { symptom: 'anal fissure', weight: 0.8 },
                    { symptom: 'hemorrhoids', weight: 0.7 },
                    { symptom: 'rectal bleeding', weight: 0.6 },
                    { symptom: 'proctitis', weight: 0.5 }
                ]
            },
            { 
                keywords: ['vagina', 'vaginal', 'vulva'], 
                category: [
                    { symptom: 'yeast infection', weight: 0.8 },
                    { symptom: 'bacterial vaginosis', weight: 0.7 },
                    { symptom: 'vaginitis', weight: 0.6 },
                    { symptom: 'STI', weight: 0.5 }
                ]
            },
            { 
                keywords: ['penis', 'genital', 'foreskin'], 
                category: [
                    { symptom: 'balanitis', weight: 0.8 },
                    { symptom: 'UTI', weight: 0.7 },
                    { symptom: 'STI', weight: 0.6 },
                    { symptom: 'phimosis', weight: 0.5 }
                ]
            },
            { 
                keywords: ['STD', 'STI', 'sexually transmitted'], 
                category: [
                    { symptom: 'chlamydia', weight: 0.8 },
                    { symptom: 'gonorrhea', weight: 0.7 },
                    { symptom: 'herpes', weight: 0.6 },
                    { symptom: 'syphilis', weight: 0.5 }
                ]
            },
            { 
                keywords: ['HIV', 'AIDS', 'immune deficiency'], 
                category: [
                    { symptom: 'HIV', weight: 0.9 },
                    { symptom: 'AIDS', weight: 0.8 },
                    { symptom: 'immune deficiency', weight: 0.7 },
                    { symptom: 'opportunistic infection', weight: 0.6 }
                ]
            },
            { 
                keywords: ['herpes', 'HSV', 'cold sore'], 
                category: [
                    { symptom: 'oral herpes', weight: 0.8 },
                    { symptom: 'genital herpes', weight: 0.7 },
                    { symptom: 'cold sores', weight: 0.6 },
                    { symptom: 'blisters', weight: 0.5 }
                ]
            },
            { 
                keywords: ['HPV', 'warts', 'human papillomavirus'], 
                category: [
                    { symptom: 'genital warts', weight: 0.8 },
                    { symptom: 'HPV', weight: 0.7 },
                    { symptom: 'cervical dysplasia', weight: 0.6 },
                    { symptom: 'skin warts', weight: 0.5 }
                ]
            },
            { 
                keywords: ['hepatitis', 'liver inflammation', 'jaundice'], 
                category: [
                    { symptom: 'hepatitis A', weight: 0.8 },
                    { symptom: 'hepatitis B', weight: 0.7 },
                    { symptom: 'hepatitis C', weight: 0.6 },
                    { symptom: 'liver damage', weight: 0.5 }
                ]
            },
            { 
                keywords: ['tuberculosis', 'TB', 'consumption'], 
                category: [
                    { symptom: 'tuberculosis', weight: 0.9 },
                    { symptom: 'lung infection', weight: 0.7 },
                    { symptom: 'chronic cough', weight: 0.6 },
                    { symptom: 'weight loss', weight: 0.5 }
                ]
            },
            { 
                keywords: ['malaria', 'mosquito', 'tropical disease'], 
                category: [
                    { symptom: 'malaria', weight: 0.9 },
                    { symptom: 'fever', weight: 0.8 },
                    { symptom: 'chills', weight: 0.7 },
                    { symptom: 'fatigue', weight: 0.6 }
                ]
            },
            { 
                keywords: ['dengue', 'breakbone fever', 'tropical'], 
                category: [
                    { symptom: 'dengue fever', weight: 0.9 },
                    { symptom: 'mosquito-borne illness', weight: 0.7 },
                    { symptom: 'high fever', weight: 0.6 },
                    { symptom: 'joint pain', weight: 0.5 }
                ]
            },
            { 
                keywords: ['zika', 'microcephaly', 'mosquito'], 
                category: [
                    { symptom: 'zika virus', weight: 0.9 },
                    { symptom: 'mosquito-borne illness', weight: 0.7 },
                    { symptom: 'fever', weight: 0.6 },
                    { symptom: 'rash', weight: 0.5 }
                ]
            },
            { 
                keywords: ['chikungunya', 'joint pain', 'tropical'], 
                category: [
                    { symptom: 'chikungunya', weight: 0.9 },
                    { symptom: 'mosquito-borne illness', weight: 0.7 },
                    { symptom: 'joint pain', weight: 0.6 },
                    { symptom: 'fever', weight: 0.5 }
                ]
            },
            { 
                keywords: ['yellow fever', 'tropical', 'jaundice'], 
                category: [
                    { symptom: 'yellow fever', weight: 0.9 },
                    { symptom: 'mosquito-borne illness', weight: 0.7 },
                    { symptom: 'jaundice', weight: 0.6 },
                    { symptom: 'liver damage', weight: 0.5 }
                ]
            },
            { 
                keywords: ['rabies', 'animal bite', 'hydrophobia'], 
                category: [
                    { symptom: 'rabies', weight: 0.9 },
                    { symptom: 'animal bite', weight: 0.7 },
                    { symptom: 'neurological symptoms', weight: 0.6 },
                    { symptom: 'fever', weight: 0.5 }
                ]
            },
            { 
                keywords: ['tetanus', 'lockjaw', 'muscle spasms'], 
                category: [
                    { symptom: 'tetanus', weight: 0.9 },
                    { symptom: 'muscle spasms', weight: 0.8 },
                    { symptom: 'lockjaw', weight: 0.7 },
                    { symptom: 'infection', weight: 0.6 }
                ]
            },
            { 
                keywords: ['meningitis', 'stiff neck', 'headache'], 
                category: [
                    { symptom: 'meningitis', weight: 0.9 },
                    { symptom: 'bacterial infection', weight: 0.7 },
                    { symptom: 'viral infection', weight: 0.6 },
                    { symptom: 'fever', weight: 0.5 }
                ]
            },
            { 
                keywords: ['encephalitis', 'brain inflammation', 'confusion'], 
                category: [
                    { symptom: 'encephalitis', weight: 0.9 },
                    { symptom: 'brain inflammation', weight: 0.7 },
                    { symptom: 'confusion', weight: 0.6 },
                    { symptom: 'fever', weight: 0.5 }
                ]
            },
            { 
                keywords: ['sepsis', 'septic', 'blood infection'], 
                category: [
                    { symptom: 'sepsis', weight: 0.9 },
                    { symptom: 'septic shock', weight: 0.8 },
                    { symptom: 'blood infection', weight: 0.7 },
                    { symptom: 'organ failure', weight: 0.6 }
                ]
            },
            { 
                keywords: ['abscess', 'boil', 'pus'], 
                category: [
                    { symptom: 'abscess', weight: 0.9 },
                    { symptom: 'skin infection', weight: 0.8 },
                    { symptom: 'boil', weight: 0.7 },
                    { symptom: 'cellulitis', weight: 0.6 }
                ]
            },
            { 
                keywords: ['cellulitis', 'skin infection', 'redness'], 
                category: [
                    { symptom: 'cellulitis', weight: 0.9 },
                    { symptom: 'skin infection', weight: 0.8 },
                    { symptom: 'bacterial infection', weight: 0.7 },
                    { symptom: 'redness', weight: 0.6 }
                ]
            },
            { 
                keywords: ['impetigo', 'school sores', 'skin infection'], 
                category: [
                    { symptom: 'impetigo', weight: 0.9 },
                    { symptom: 'skin infection', weight: 0.8 },
                    { symptom: 'bacterial infection', weight: 0.7 },
                    { symptom: 'blisters', weight: 0.6 }
                ]
            },
            { 
                keywords: ['ringworm', 'tinea', 'fungal'], 
                category: [
                    { symptom: 'ringworm', weight: 0.9 },
                    { symptom: 'fungal infection', weight: 0.8 },
                    { symptom: 'athletes foot', weight: 0.7 },
                    { symptom: 'jock itch', weight: 0.6 }
                ]
            },
            { 
                keywords: ['scabies', 'mites', 'itchy rash'], 
                category: [
                    { symptom: 'scabies', weight: 0.9 },
                    { symptom: 'mite infestation', weight: 0.8 },
                    { symptom: 'itchy rash', weight: 0.7 },
                    { symptom: 'skin irritation', weight: 0.6 }
                ]
            },
            { 
                keywords: ['lice', 'head lice', 'nits'], 
                category: [
                    { symptom: 'head lice', weight: 0.9 },
                    { symptom: 'lice infestation', weight: 0.8 },
                    { symptom: 'itchy scalp', weight: 0.7 },
                    { symptom: 'nits', weight: 0.6 }
                ]
            },
            { 
                keywords: ['bed bugs', 'bites', 'insect'], 
                category: [
                    { symptom: 'bed bug bites', weight: 0.9 },
                    { symptom: 'itchy bites', weight: 0.8 },
                    { symptom: 'skin irritation', weight: 0.7 },
                    { symptom: 'allergic reaction', weight: 0.6 }
                ]
            },
            { 
                keywords: ['spider bite', 'insect bite', 'venom'], 
                category: [
                    { symptom: 'spider bite', weight: 0.9 },
                    { symptom: 'insect bite', weight: 0.8 },
                    { symptom: 'venom', weight: 0.7 },
                    { symptom: 'allergic reaction', weight: 0.6 }
                ]
            },
            { 
                keywords: ['bee sting', 'wasp', 'allergic reaction'], 
                category: [
                    { symptom: 'bee sting', weight: 0.9 },
                    { symptom: 'wasp sting', weight: 0.8 },
                    { symptom: 'allergic reaction', weight: 0.7 },
                    { symptom: 'anaphylaxis', weight: 0.6 }
                ]
            },
            { 
                keywords: ['snake bite', 'venom', 'reptile'], 
                category: [
                    { symptom: 'snake bite', weight: 0.9 },
                    { symptom: 'venom', weight: 0.8 },
                    { symptom: 'poisoning', weight: 0.7 },
                    { symptom: 'tissue damage', weight: 0.6 }
                ]
            },
            { 
                keywords: ['jellyfish', 'sting', 'marine'], 
                category: [
                    { symptom: 'jellyfish sting', weight: 0.9 },
                    { symptom: 'marine sting', weight: 0.8 },
                    { symptom: 'venom', weight: 0.7 },
                    { symptom: 'skin irritation', weight: 0.6 }
                ]
            },
            { 
                keywords: ['sunburn', 'UV', 'radiation'], 
                category: [
                    { symptom: 'sunburn', weight: 0.9 },
                    { symptom: 'skin damage', weight: 0.8 },
                    { symptom: 'radiation burn', weight: 0.7 },
                    { symptom: 'skin cancer risk', weight: 0.6 }
                ]
            },
            { 
                keywords: ['frostbite', 'cold injury', 'freeze'], 
                category: [
                    { symptom: 'frostbite', weight: 0.9 },
                    { symptom: 'cold injury', weight: 0.8 },
                    { symptom: 'tissue damage', weight: 0.7 },
                    { symptom: 'nerve damage', weight: 0.6 }
                ]
            },
            { 
                keywords: ['burn', 'scald', 'heat injury'], 
                category: [
                    { symptom: 'burn', weight: 0.9 },
                    { symptom: 'heat injury', weight: 0.8 },
                    { symptom: 'tissue damage', weight: 0.7 },
                    { symptom: 'blisters', weight: 0.6 }
                ]
            },
            { 
                keywords: ['cut', 'laceration', 'wound'], 
                category: [
                    { symptom: 'cut', weight: 0.9 },
                    { symptom: 'laceration', weight: 0.8 },
                    { symptom: 'wound', weight: 0.7 },
                    { symptom: 'bleeding', weight: 0.6 }
                ]
            },
            { 
                keywords: ['abrasion', 'scrape', 'graze'], 
                category: [
                    { symptom: 'abrasion', weight: 0.9 },
                    { symptom: 'scrape', weight: 0.8 },
                    { symptom: 'skin injury', weight: 0.7 },
                    { symptom: 'graze', weight: 0.6 }
                ]
            },
            { 
                keywords: ['bruise', 'contusion', 'hematoma'], 
                category: [
                    { symptom: 'bruise', weight: 0.9 },
                    { symptom: 'contusion', weight: 0.8 },
                    { symptom: 'hematoma', weight: 0.7 },
                    { symptom: 'tissue damage', weight: 0.6 }
                ]
            },
            { 
                keywords: ['sprain', 'ligament', 'twist'], 
                category: [
                    { symptom: 'sprain', weight: 0.9 },
                    { symptom: 'ligament injury', weight: 0.8 },
                    { symptom: 'twisted ankle', weight: 0.7 },
                    { symptom: 'swelling', weight: 0.6 }
                ]
            },
            { 
                keywords: ['strain', 'muscle tear', 'pull'], 
                category: [
                    { symptom: 'strain', weight: 0.9 },
                    { symptom: 'muscle tear', weight: 0.8 },
                    { symptom: 'pulled muscle', weight: 0.7 },
                    { symptom: 'muscle pain', weight: 0.6 }
                ]
            },
            { 
                keywords: ['fracture', 'broken bone', 'cast'], 
                category: [
                    { symptom: 'fracture', weight: 0.9 },
                    { symptom: 'broken bone', weight: 0.8 },
                    { symptom: 'bone injury', weight: 0.7 },
                    { symptom: 'swelling', weight: 0.6 }
                ]
            },
            { 
                keywords: ['dislocation', 'joint out', 'subluxation'], 
                category: [
                    { symptom: 'dislocation', weight: 0.9 },
                    { symptom: 'joint injury', weight: 0.8 },
                    { symptom: 'subluxation', weight: 0.7 },
                    { symptom: 'pain', weight: 0.6 }
                ]
            },
            { 
                keywords: ['concussion', 'head injury', 'brain trauma'], 
                category: [
                    { symptom: 'concussion', weight: 0.9 },
                    { symptom: 'head injury', weight: 0.8 },
                    { symptom: 'brain trauma', weight: 0.7 },
                    { symptom: 'dizziness', weight: 0.6 }
                ]
            },
            { 
                keywords: ['whiplash', 'neck injury', 'car accident'], 
                category: [
                    { symptom: 'whiplash', weight: 0.9 },
                    { symptom: 'neck injury', weight: 0.8 },
                    { symptom: 'soft tissue injury', weight: 0.7 },
                    { symptom: 'pain', weight: 0.6 }
                ]
            },
            { 
                keywords: ['shock', 'trauma', 'circulatory'], 
                category: [
                    { symptom: 'shock', weight: 0.9 },
                    { symptom: 'circulatory collapse', weight: 0.8 },
                    { symptom: 'trauma', weight: 0.7 },
                    { symptom: 'low blood pressure', weight: 0.6 }
                ]
            },
            { 
                keywords: ['bleeding', 'hemorrhage', 'blood loss'], 
                category: [
                    { symptom: 'bleeding', weight: 0.9 },
                    { symptom: 'hemorrhage', weight: 0.8 },
                    { symptom: 'blood loss', weight: 0.7 },
                    { symptom: 'anemia', weight: 0.6 }
                ]
            },
            { 
                keywords: ['nosebleed', 'epistaxis', 'nasal bleeding'], 
                category: [
                    { symptom: 'nosebleed', weight: 0.9 },
                    { symptom: 'epistaxis', weight: 0.8 },
                    { symptom: 'nasal bleeding', weight: 0.7 },
                    { symptom: 'dryness', weight: 0.6 }
                ]
            },
            { 
                keywords: ['internal bleeding', 'hematemesis', 'melena'], 
                category: [
                    { symptom: 'internal bleeding', weight: 0.9 },
                    { symptom: 'gastrointestinal bleed', weight: 0.8 },
                    { symptom: 'hematemesis', weight: 0.7 },
                    { symptom: 'melena', weight: 0.6 }
                ]
            },
            { 
                keywords: ['anemia', 'iron deficiency', 'low hemoglobin'], 
                category: [
                    { symptom: 'anemia', weight: 0.9 },
                    { symptom: 'iron deficiency', weight: 0.8 },
                    { symptom: 'low hemoglobin', weight: 0.7 },
                    { symptom: 'fatigue', weight: 0.6 }
                ]
            },
            { 
                keywords: ['hemophilia', 'bleeding disorder', 'clotting'], 
                category: [
                    { symptom: 'hemophilia', weight: 0.9 },
                    { symptom: 'bleeding disorder', weight: 0.8 },
                    { symptom: 'clotting disorder', weight: 0.7 },
                    { symptom: 'bruising', weight: 0.6 }
                ]
            },
            { 
                keywords: ['leukemia', 'blood cancer', 'bone marrow'], 
                category: [
                    { symptom: 'leukemia', weight: 0.9 },
                    { symptom: 'blood cancer', weight: 0.8 },
                    { symptom: 'bone marrow disorder', weight: 0.7 },
                    { symptom: 'fatigue', weight: 0.6 }
                ]
            },
            { 
                keywords: ['lymphoma', 'hodgkin', 'non-hodgkin'], 
                category: [
                    { symptom: 'lymphoma', weight: 0.9 },
                    { symptom: 'Hodgkins lymphoma', weight: 0.8 },
                    { symptom: 'non-Hodgkin lymphoma', weight: 0.7 },
                    { symptom: 'swollen lymph nodes', weight: 0.6 }
                ]
            },
            { 
                keywords: ['myeloma', 'plasma cells', 'bone pain'], 
                category: [
                    { symptom: 'multiple myeloma', weight: 0.9 },
                    { symptom: 'bone pain', weight: 0.8 },
                    { symptom: 'plasma cell disorder', weight: 0.7 },
                    { symptom: 'fatigue', weight: 0.6 }
                ]
            },
            { 
                keywords: ['sickle cell', 'anemia', 'crescent'], 
                category: [
                    { symptom: 'sickle cell anemia', weight: 0.9 },
                    { symptom: 'genetic disorder', weight: 0.8 },
                    { symptom: 'pain crisis', weight: 0.7 },
                    { symptom: 'fatigue', weight: 0.6 }
                ]
            },
            { 
                keywords: ['thalassemia', 'hemoglobin', 'genetic'], 
                category: [
                    { symptom: 'thalassemia', weight: 0.9 },
                    { symptom: 'genetic disorder', weight: 0.8 },
                    { symptom: 'anemia', weight: 0.7 },
                    { symptom: 'fatigue', weight: 0.6 }
                ]
            },
            { 
                keywords: ['clot', 'thrombosis', 'DVT'], 
                category: [
                    { symptom: 'blood clot', weight: 0.9 },
                    { symptom: 'deep vein thrombosis', weight: 0.8 },
                    { symptom: 'thrombosis', weight: 0.7 },
                    { symptom: 'swelling', weight: 0.6 }
                ]
            },
            { 
                keywords: ['embolism', 'pulmonary', 'traveling clot'], 
                category: [
                    { symptom: 'pulmonary embolism', weight: 0.9 },
                    { symptom: 'blood clot', weight: 0.8 },
                    { symptom: 'shortness of breath', weight: 0.7 },
                    { symptom: 'chest pain', weight: 0.6 }
                ]
            },
            { 
                keywords: ['stroke', 'cerebrovascular', 'brain attack'], 
                category: [
                    { symptom: 'stroke', weight: 0.9 },
                    { symptom: 'brain attack', weight: 0.8 },
                    { symptom: 'neurological deficit', weight: 0.7 },
                    { symptom: 'speech difficulty', weight: 0.6 }
                ]
            },
            { 
                keywords: ['heart attack', 'myocardial', 'chest pain'], 
                category: [
                    { symptom: 'heart attack', weight: 0.9 },
                    { symptom: 'myocardial infarction', weight: 0.8 },
                    { symptom: 'chest pain', weight: 0.7 },
                    { symptom: 'shortness of breath', weight: 0.6 }
                ]
            },
            { 
                keywords: ['angina', 'chest pain', 'heart'], 
                category: [
                    { symptom: 'angina', weight: 0.9 },
                    { symptom: 'chest pain', weight: 0.8 },
                    { symptom: 'heart disease', weight: 0.7 },
                    { symptom: 'coronary artery disease', weight: 0.6 }
                ]
            },
            { 
                keywords: ['arrhythmia', 'irregular heartbeat', 'palpitations'], 
                category: [
                    { symptom: 'arrhythmia', weight: 0.9 },
                    { symptom: 'irregular heartbeat', weight: 0.8 },
                    { symptom: 'palpitations', weight: 0.7 },
                    { symptom: 'heart flutter', weight: 0.6 }
                ]
            },
            { 
                keywords: ['atrial fibrillation', 'afib', 'irregular'], 
                category: [
                    { symptom: 'atrial fibrillation', weight: 0.9 },
                    { symptom: 'irregular heartbeat', weight: 0.8 },
                    { symptom: 'palpitations', weight: 0.7 },
                    { symptom: 'stroke risk', weight: 0.6 }
                ]
            },
            { 
                keywords: ['heart failure', 'congestive', 'fluid retention'], 
                category: [
                    { symptom: 'heart failure', weight: 0.9 },
                    { symptom: 'congestive heart failure', weight: 0.8 },
                    { symptom: 'fluid retention', weight: 0.7 },
                    { symptom: 'shortness of breath', weight: 0.6 }
                ]
            },
            { 
                keywords: ['cardiomyopathy', 'heart muscle', 'enlarged'], 
                category: [
                    { symptom: 'cardiomyopathy', weight: 0.9 },
                    { symptom: 'heart muscle disease', weight: 0.8 },
                    { symptom: 'enlarged heart', weight: 0.7 },
                    { symptom: 'fatigue', weight: 0.6 }
                ]
            },
            { 
                keywords: ['endocarditis', 'heart infection', 'valve'], 
                category: [
                    { symptom: 'endocarditis', weight: 0.9 },
                    { symptom: 'heart infection', weight: 0.8 },
                    { symptom: 'valve damage', weight: 0.7 },
                    { symptom: 'fever', weight: 0.6 }
                ]
            },
            { 
                keywords: ['pericarditis', 'heart lining', 'chest pain'], 
                category: [
                    { symptom: 'pericarditis', weight: 0.9 },
                    { symptom: 'heart lining inflammation', weight: 0.8 },
                    { symptom: 'chest pain', weight: 0.7 },
                    { symptom: 'fever', weight: 0.6 }
                ]
            },
            { 
                keywords: ['aortic', 'aneurysm', 'dissection'], 
                category: [
                    { symptom: 'aortic aneurysm', weight: 0.9 },
                    { symptom: 'aortic dissection', weight: 0.8 },
                    { symptom: 'chest pain', weight: 0.7 },
                    { symptom: 'rupture risk', weight: 0.6 }
                ]
            }
            // ... other contextual mappings with weights
        ];
        
        // Common symptom clusters (often co-occurring symptoms)
        this.symptomClusters = [
            ['fever', 'cough', 'fatigue'], // Common for respiratory infections
            ['joint pain', 'fatigue', 'rash'], // Common for autoimmune
            ['abdominal pain', 'nausea', 'vomiting'], // GI issues
            ['headache', 'sensitivity to light', 'nausea'] // Migraine pattern
        ];
        
        // Age and gender considerations
        this.demographicFactors = {
            'Child': {
                increasedRisk: ['Common Cold', 'Ear Infection', 'Roseola'],
                decreasedRisk: ['Heart Disease', 'COPD', 'Gout']
            },
            'Elderly': {
                increasedRisk: ['Pneumonia', 'UTI', 'Stroke'],
                decreasedRisk: ['ADHD', 'Anorexia']
            },
            'Female': {
                increasedRisk: ['UTI', 'Autoimmune Disorders', 'Migraine'],
                decreasedRisk: ['Gout', 'Prostate Cancer']
            },
            'Male': {
                increasedRisk: ['Gout', 'Heart Disease'],
                decreasedRisk: ['Osteoporosis', 'Breast Cancer']
            }
        };
    }

    extractSymptoms(text, demographicInfo = {}) {
        const cleanedText = this.normalizeText(text);
        const extractedSymptoms = new Map(); // Using Map to store symptoms with confidence scores

        // Direct symptom matching with confidence based on context
        this.symptoms.forEach(symptom => {
            const regex = new RegExp(`\\b${symptom.replace(/ /g, '\\s+')}\\b`, 'gi');
            const matches = cleanedText.match(regex);
            if (matches) {
                // Higher confidence if exact match or repeated mentions
                const confidence = Math.min(0.9, 0.5 + (matches.length * 0.2));
                extractedSymptoms.set(symptom, confidence);
            }
        });

        // Enhanced contextual symptom matching with weights
        this.contextualSymptoms.forEach(({ keywords, category }) => {
            keywords.forEach(keyword => {
                if (cleanedText.includes(keyword)) {
                    category.forEach(({ symptom, weight }) => {
                        const currentConfidence = extractedSymptoms.get(symptom) || 0;
                        // Use the maximum confidence between existing and new
                        extractedSymptoms.set(symptom, Math.max(currentConfidence, weight * 0.8));
                    });
                }
            });
        });

        // Check for symptom negation (e.g., "no fever")
        Array.from(extractedSymptoms.keys()).forEach(symptom => {
            const negationRegex = new RegExp(`(no|not|without)\\s+${symptom.replace(/ /g, '\\s+')}`, 'i');
            if (negationRegex.test(text)) {
                extractedSymptoms.delete(symptom);
            }
        });

        // Check for symptom clusters which increase confidence
        this.symptomClusters.forEach(cluster => {
            const presentSymptoms = cluster.filter(s => extractedSymptoms.has(s));
            if (presentSymptoms.length >= 2) {
                // Boost confidence for symptoms in complete clusters
                presentSymptoms.forEach(symptom => {
                    extractedSymptoms.set(symptom, Math.min(1, extractedSymptoms.get(symptom) + 0.15));
                });
            }
        });

        // Apply demographic considerations
        if (demographicInfo.age) {
            const ageGroup = demographicInfo.age < 18 ? 'Child' : 
                           demographicInfo.age > 65 ? 'Elderly' : null;
            
            if (ageGroup) {
                this.demographicFactors[ageGroup].increasedRisk.forEach(disease => {
                    // Increase confidence for symptoms associated with age-related diseases
                    Object.entries(this.symptomMap).forEach(([symptom, diseases]) => {
                        if (diseases.some(d => d.name === disease)) {
                            const current = extractedSymptoms.get(symptom) || 0;
                            extractedSymptoms.set(symptom, Math.min(1, current + 0.1));
                        }
                    });
                });
            }
        }

        return Array.from(extractedSymptoms.entries()).map(([symptom, confidence]) => ({
            symptom,
            confidence
        }));
    }

    normalizeText(text) {
        return text.toLowerCase()
            .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, " ")
            .replace(/\s{2,}/g, " ")
            .replace(/\b(?:my|i|me|have|has|had|having|feel|feeling|felt)\b/g, "")
            .trim();
    }

    findPotentialDiseases(symptomsWithConfidence, demographicInfo = {}) {
        const diseaseScores = {};
        const symptomNames = symptomsWithConfidence.map(s => s.symptom);

        // First pass: basic scoring with weights and confidence
        symptomsWithConfidence.forEach(({ symptom, confidence }) => {
            const matchedDiseases = this.symptomMap[symptom] || [];
            
            matchedDiseases.forEach(disease => {
                if (!diseaseScores[disease.name]) {
                    diseaseScores[disease.name] = {
                        score: 0,
                        weightedScore: 0,
                        symptoms: [],
                        maxSeverity: 0,
                        symptomConfidences: {}
                    };
                }
                
                // Basic score (sum of severities)
                diseaseScores[disease.name].score += disease.severity;
                
                // Weighted score (severity * disease weight * symptom confidence)
                diseaseScores[disease.name].weightedScore += 
                    disease.severity * disease.weight * confidence;
                
                diseaseScores[disease.name].symptoms.push(symptom);
                diseaseScores[disease.name].symptomConfidences[symptom] = confidence;
                
                if (disease.severity > diseaseScores[disease.name].maxSeverity) {
                    diseaseScores[disease.name].maxSeverity = disease.severity;
                }
            });
        });

        // Second pass: consider disease relationships and expected symptoms
        Object.keys(diseaseScores).forEach(disease => {
            if (this.diseaseRelations[disease]) {
                let relationshipScore = 0;
                let totalPossible = 0;
                
                // Check how many expected symptoms are present
                Object.entries(this.diseaseRelations[disease]).forEach(([relatedSymptom, prob]) => {
                    totalPossible += prob;
                    if (symptomNames.includes(relatedSymptom)) {
                        relationshipScore += prob;
                    }
                });
                
                if (totalPossible > 0) {
                    const completenessRatio = relationshipScore / totalPossible;
                    // Boost score based on how complete the symptom picture is
                    diseaseScores[disease].weightedScore *= (1 + completenessRatio * 0.5);
                }
            }
        });

        // Third pass: apply demographic factors
        if (demographicInfo.age) {
            const ageGroup = demographicInfo.age < 18 ? 'Child' : 
                           demographicInfo.age > 65 ? 'Elderly' : null;
            
            if (ageGroup) {
                Object.keys(diseaseScores).forEach(disease => {
                    if (this.demographicFactors[ageGroup].increasedRisk.includes(disease)) {
                        diseaseScores[disease].weightedScore *= 1.3;
                    }
                    if (this.demographicFactors[ageGroup].decreasedRisk.includes(disease)) {
                        diseaseScores[disease].weightedScore *= 0.7;
                    }
                });
            }
        }

        if (demographicInfo.gender) {
            Object.keys(diseaseScores).forEach(disease => {
                if (this.demographicFactors[demographicInfo.gender]?.increasedRisk.includes(disease)) {
                    diseaseScores[disease].weightedScore *= 1.2;
                }
                if (this.demographicFactors[demographicInfo.gender]?.decreasedRisk.includes(disease)) {
                    diseaseScores[disease].weightedScore *= 0.8;
                }
            });
        }

        // Convert to array and sort
        return Object.entries(diseaseScores)
            .map(([name, data]) => ({
                name,
                score: data.score,
                weightedScore: data.weightedScore,
                maxSeverity: data.maxSeverity,
                matchedSymptoms: data.symptoms,
                symptomConfidences: data.symptomConfidences,
                confidence: Math.min(1, data.weightedScore / 10) // Normalize to 0-1
            }))
            .sort((a, b) => {
                // First by confidence (weighted score)
                if (b.confidence !== a.confidence) {
                    return b.confidence - a.confidence;
                }
                // Then by max severity (lower first)
                if (a.maxSeverity !== b.maxSeverity) {
                    return a.maxSeverity - b.maxSeverity;
                }
                // Then by number of matched symptoms
                return b.matchedSymptoms.length - a.matchedSymptoms.length;
            })
            .slice(0, 5); // Return top 5
    }

    generateReport(diseases, symptoms) {
        if (diseases.length === 0) {
            return '<div class="alert alert-info">No likely conditions identified based on the symptoms provided. ' + 
                   'If symptoms persist or worsen, please consult a healthcare professional.</div>';
        }

        const severityLevels = {
            1: 'Mild (typically self-limiting)',
            2: 'Moderate (may require medical attention)',
            3: 'Serious (should see a doctor)',
            4: 'Severe (seek immediate medical care)'
        };

        // Group by severity for better presentation
        const groupedResults = {
            high: diseases.filter(d => d.maxSeverity >= 3),
            medium: diseases.filter(d => d.maxSeverity === 2),
            low: diseases.filter(d => d.maxSeverity === 1)
        };

        let html = '<div class="results-container">';
        
        // Show high severity first
        if (groupedResults.high.length > 0) {
            html += '<h3 class="severity-high">Conditions Needing Prompt Attention</h3>';
            html += groupedResults.high.map(disease => this.formatDiseaseResult(disease, severityLevels)).join('');
        }
        
        // Then medium
        if (groupedResults.medium.length > 0) {
            html += '<h3 class="severity-medium">Conditions That May Need Medical Attention</h3>';
            html += groupedResults.medium.map(disease => this.formatDiseaseResult(disease, severityLevels)).join('');
        }
        
        // Then low
        if (groupedResults.low.length > 0) {
            html += '<h3 class="severity-low">Common, Typically Mild Conditions</h3>';
            html += groupedResults.low.map(disease => this.formatDiseaseResult(disease, severityLevels)).join('');
        }
        
        // Add disclaimer
        html += `<div class="disclaimer">
            <p><strong>Note:</strong> This tool is for informational purposes only and is not a substitute 
            for professional medical advice. Always consult a healthcare provider for proper diagnosis.</p>
            <p>Based on your reported symptoms: ${symptoms.map(s => s.symptom).join(', ')}</p>
        </div>`;
        
        html += '</div>';
        return html;
    }

    formatDiseaseResult(disease, severityLevels) {
        const confidencePercentage = Math.round(disease.confidence * 100);
        const confidenceColor = confidencePercentage > 70 ? 'high-confidence' : 
                              confidencePercentage > 40 ? 'medium-confidence' : 'low-confidence';
        
        return `
        <div class="result-item severity-${disease.maxSeverity}">
            <div class="result-header">
                <h4>${disease.name}</h4>
                <span class="confidence-badge ${confidenceColor}">${confidencePercentage}% match</span>
            </div>
            <div class="result-details">
                <p><strong>Severity:</strong> ${severityLevels[disease.maxSeverity]}</p>
                <p><strong>Matched Symptoms:</strong></p>
                <ul>
                    ${disease.matchedSymptoms.map(s => 
                        `<li>${s} (${Math.round(disease.symptomConfidences[s] * 100)}%)</li>`
                    ).join('')}
                </ul>
                ${disease.maxSeverity >= 3 ? 
                    '<div class="alert alert-warning">This condition may require prompt medical attention.</div>' : ''}
            </div>
        </div>`;
    }

    processInput(inputText, demographicInfo = {}) {
        const symptoms = this.extractSymptoms(inputText, demographicInfo);
        if (symptoms.length === 0) {
            return '<div class="alert alert-warning">No recognizable symptoms found in your description. ' +
                   'Please try to describe your symptoms in more detail.</div>';
        }
        
        const potentialDiseases = this.findPotentialDiseases(symptoms, demographicInfo);
        return this.generateReport(potentialDiseases, symptoms);
    }
}

// Enhanced Application Initialization
document.addEventListener('DOMContentLoaded', () => {
    const symptomsInput = document.getElementById('symptomsInput');
    const ageInput = document.getElementById('ageInput');
    const genderInput = document.getElementById('genderInput');
    const checkButton = document.getElementById('checkButton');
    const resultContainer = document.getElementById('resultContainer');

    const symptomChecker = new EnhancedSymptomChecker(SYMPTOM_DISEASE_MAP, DISEASE_RELATIONS);

    checkButton.addEventListener('click', () => {
        const inputText = symptomsInput.value;
        const demographicInfo = {
            age: ageInput.value ? parseInt(ageInput.value) : null,
            gender: genderInput.value || null
        };
        
        if (!inputText.trim()) {
            resultContainer.innerHTML = '<div class="alert alert-danger">Please describe your symptoms.</div>';
            return;
        }

        resultContainer.innerHTML = '<div class="loading">Analyzing symptoms...</div>';
        
        // Small delay to allow UI to update
        setTimeout(() => {
            resultContainer.innerHTML = symptomChecker.processInput(inputText, demographicInfo);
        }, 300);
    });
});