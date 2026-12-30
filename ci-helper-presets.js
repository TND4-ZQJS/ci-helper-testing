// ci-helper-presets.js
// Manulife Form 7733C (48 Covered Events: Schedule I 1-47 + Schedule II Angioplasty)
// + Manulife Q610 Required Reports + Contract Anchors + Clinical Reference Suggestions

window.CI_HELPER_UNIVERSAL_Q1 = [
  "Detected during routine health screening / medical checkup",
  "Referred following abnormal blood / imaging test"
];

window.CI_HELPER_PRESETS = [
  {
    "id": "01_stroke",
    "schedule": "I",
    "num": 1,
    "label": "Stroke",
    "category": "Neurological",
    "keywords": "cerebrovascular accident cva infarct brain hemorrhage embolization",
    "assessmentPeriod": "3 months",
    "q1": [
      "Sudden weakness or numbness on one side of body",
      "Slurred speech or difficulty speaking",
      "Facial droop or sudden loss of balance / coordination",
      "Sudden severe headache or visual disturbance"
    ],
    "q4": [
      "Cerebrovascular accident (Stroke) with neurological deficit",
      "Ischemic stroke confirmed on brain imaging",
      "Intracerebral hemorrhage confirmed on brain imaging"
    ],
    "q5": {
      "q610": [
        "CT Scan of Brain Report",
        "MRI of Brain Report",
        "Neurologist Specialist Medical Report"
      ],
      "contract": [
        "Neurological Deficit Assessment (3-Month Review)"
      ],
      "ref": [
        "Carotid Doppler Ultrasound Report",
        "Echocardiogram Report"
      ]
    },
    "q6": [
      "Acute inpatient stroke management and thrombolysis / neuro-care",
      "Antiplatelet / anticoagulant and secondary prevention medication",
      "Ongoing physiotherapy, occupational therapy and speech rehabilitation"
    ]
  },
  {
    "id": "02_heart_attack",
    "schedule": "I",
    "num": 2,
    "label": "Heart Attack",
    "category": "Cardiac",
    "keywords": "acute myocardial infarction ami stemi nstemi chest pain troponin",
    "assessmentPeriod": null,
    "q1": [
      "Acute central chest pain / tightness",
      "Chest discomfort radiating to left arm, neck or jaw",
      "Sudden shortness of breath and diaphoresis (cold sweat)"
    ],
    "q4": [
      "Acute Myocardial Infarction (Heart Attack)",
      "ST-Elevation Myocardial Infarction (STEMI)",
      "Non-ST-Elevation Myocardial Infarction (NSTEMI)"
    ],
    "q5": {
      "q610": [
        "ECG Changes Report",
        "Cardiac Enzyme Assay Report (CK-MB, Troponin T, Troponin I)",
        "Echocardiogram Report",
        "Coronary Angiogram Report"
      ],
      "contract": [
        "Cardiologist / Physician Confirmation Report"
      ],
      "ref": []
    },
    "q6": [
      "Emergency coronary care unit (CCU) admission and reperfusion therapy",
      "Percutaneous coronary intervention (PCI) / medical stabilization",
      "Dual antiplatelet, statin and cardiac rehabilitation therapy"
    ]
  },
  {
    "id": "03_kidney_failure",
    "schedule": "I",
    "num": 3,
    "label": "Kidney Failure",
    "category": "Organ Failure",
    "keywords": "end stage renal disease esrd dialysis transplant creatinine egfr",
    "assessmentPeriod": null,
    "q1": [
      "Progressive fatigue, nausea and reduced urine output",
      "Generalized swelling (edema) of legs, ankles or face",
      "Shortness of breath and persistent lethargy"
    ],
    "q4": [
      "End-Stage Kidney Failure (Chronic Irreversible Renal Failure)",
      "Bilateral end-stage renal disease requiring regular dialysis"
    ],
    "q5": {
      "q610": [
        "Copy of Kidney Dialysis Consultation Card (3 consecutive months)",
        "Kidney Transplantation Report (if applicable)",
        "Renal Function Test Report (Renal Profile & eGFR)",
        "Full Blood Count Report",
        "Urinalysis Report",
        "Ultrasound / CT Scan of Kidneys Report",
        "Renal Histopathology Report (if applicable)"
      ],
      "contract": [],
      "ref": []
    },
    "q6": [
      "Initiation of regular maintenance hemodialysis",
      "Initiation of continuous ambulatory peritoneal dialysis (CAPD)",
      "Renal transplantation and immunosuppressive management",
      "Renal supportive medication and dietary fluid control"
    ]
  },
  {
    "id": "04_cancer",
    "schedule": "I",
    "num": 4,
    "label": "Cancer",
    "category": "Oncology",
    "keywords": "malignant tumour tumor carcinoma leukemia lymphoma sarcoma melanoma",
    "assessmentPeriod": null,
    "isCancer": true,
    "q1": [
      "Palpable lump or localized swelling",
      "Unexplained weight loss and persistent fatigue",
      "Persistent localized pain or abnormal bleeding / discharge"
    ],
    "q4": [
      "Malignant tumour confirmed on histological examination",
      "Invasive malignancy undergoing oncological management"
    ],
    "q5": {
      "q610": [
        "Histopathology Report",
        "Bone Marrow Aspiration / Trephine Biopsy Report",
        "CT Scan / MRI / Ultrasound Report",
        "Cancer Tumour Marker Report",
        "Blood and Laboratory Test Report"
      ],
      "contract": [],
      "ref": [
        "PET-CT Staging Scan Report"
      ]
    },
    "q6": [
      "Surgical resection of tumour",
      "Systemic chemotherapy",
      "Targeted therapy / immunotherapy",
      "Radiotherapy",
      "Hormonal / endocrine therapy"
    ],
    "subtypes": {
      "breast": {
        "label": "Breast",
        "q4Text": "Malignant tumour of the breast (Breast Cancer)",
        "q1Priority": [
          "Palpable breast lump / skin dimpling",
          "Nipple discharge or axillary swelling"
        ],
        "q5Priority": [
          "Histopathology Report",
          "Mammogram & Breast Ultrasound Report",
          "CT Scan / MRI / Bone Scan Staging Report",
          "ER / PR / HER2 Receptor Status Report",
          "Blood and Laboratory Test Report"
        ]
      },
      "colon": {
        "label": "Colorectal / Colon",
        "q4Text": "Malignant tumour of the colon / rectum (Colorectal Cancer)",
        "q1Priority": [
          "Change in bowel habits / rectal bleeding",
          "Unexplained anemia, abdominal pain or weight loss"
        ],
        "q5Priority": [
          "Colonoscopy & Histopathology Biopsy Report",
          "CEA Tumour Marker Report",
          "CT Scan of Thorax, Abdomen & Pelvis Report",
          "Blood and Laboratory Test Report"
        ]
      },
      "lung": {
        "label": "Lung",
        "q4Text": "Malignant tumour of the lung (Lung Cancer)",
        "q1Priority": [
          "Persistent cough or hemoptysis (coughing blood)",
          "Progressive shortness of breath and chest discomfort"
        ],
        "q5Priority": [
          "Bronchoscopy / CT-Guided Lung Biopsy Histopathology Report",
          "CT Scan of Thorax / PET-CT Report",
          "Molecular / EGFR / ALK Biomarker Report",
          "Blood and Laboratory Test Report"
        ]
      },
      "prostate": {
        "label": "Prostate",
        "q4Text": "Malignant tumour of the prostate (Prostate Cancer)",
        "q1Priority": [
          "Urinary frequency, weak stream or nocturia",
          "Elevated PSA found during medical screening"
        ],
        "q5Priority": [
          "Prostate Biopsy Histopathology Report (Gleason & TNM Staging)",
          "PSA Tumour Marker Report",
          "MRI Pelvis / Bone Scan Report",
          "Blood and Laboratory Test Report"
        ]
      },
      "thyroid": {
        "label": "Thyroid",
        "q4Text": "Malignant tumour of the thyroid gland (Thyroid Cancer)",
        "q1Priority": [
          "Anterior neck swelling / thyroid nodule",
          "Hoarseness of voice or difficulty swallowing"
        ],
        "q5Priority": [
          "Thyroid Histopathology / FNAC Report (TNM Staging)",
          "Neck Ultrasound / CT Scan Report",
          "Thyroid Function & Thyroglobulin Report",
          "Blood and Laboratory Test Report"
        ]
      },
      "bladder": {
        "label": "Bladder",
        "q4Text": "Malignant tumour of the urinary bladder (Bladder Cancer)",
        "q1Priority": [
          "Painless hematuria (blood in urine)",
          "Painful or frequent urination"
        ],
        "q5Priority": [
          "Cystoscopy & TURBT Histopathology Report (TNM Staging)",
          "CT Urogram / MRI Pelvis Report",
          "Urine Cytology & Laboratory Report"
        ]
      },
      "leukemia": {
        "label": "Leukemia",
        "q4Text": "Leukemia (Hematological Malignancy)",
        "q1Priority": [
          "Persistent fatigue, pallor and recurrent infections",
          "Unexplained bruising, petechiae or bleeding gums"
        ],
        "q5Priority": [
          "Bone Marrow Aspiration & Trephine Biopsy Report",
          "Peripheral Blood Film & Full Blood Count Report",
          "Flow Cytometry / Immunophenotyping & Cytogenetics Report",
          "Blood and Laboratory Test Report"
        ]
      },
      "lymphoma": {
        "label": "Lymphoma",
        "q4Text": "Lymphoma (Malignant Lymphoproliferative Disease)",
        "q1Priority": [
          "Painless enlarged lymph nodes (neck, axilla or groin)",
          "Persistent fever, night sweats and weight loss"
        ],
        "q5Priority": [
          "Excisional Lymph Node Histopathology & Immunohistochemistry Report",
          "Bone Marrow Aspiration / Trephine Biopsy Report",
          "PET-CT / CT Staging Scan Report",
          "LDH & Full Blood Count Report"
        ]
      },
      "sarcoma": {
        "label": "Sarcoma",
        "q4Text": "Malignant Sarcoma of soft tissue / bone",
        "q1Priority": [
          "Deep-seated enlarging soft tissue or bone mass",
          "Persistent localized bone or limb pain"
        ],
        "q5Priority": [
          "Core Needle / Surgical Biopsy Histopathology Report",
          "MRI of Primary Site & CT Thorax Report",
          "Blood and Laboratory Test Report"
        ]
      },
      "melanoma": {
        "label": "Melanoma (Skin)",
        "q4Text": "Malignant Melanoma of the skin",
        "q1Priority": [
          "Changing pigmented skin lesion / irregular mole",
          "Bleeding or ulcerating dark skin lesion"
        ],
        "q5Priority": [
          "Skin Excision Biopsy Histopathology Report (Breslow Depth)",
          "Sentinel Lymph Node / CT / PET-CT Staging Report",
          "Blood and Laboratory Test Report"
        ]
      },
      "other": {
        "label": "Other Organ / Type",
        "q4Text": "Malignant tumour (specify primary organ site)",
        "q5Priority": [
          "Histopathology Report",
          "CT Scan / MRI / Ultrasound Report",
          "Cancer Tumour Marker Report",
          "Blood and Laboratory Test Report"
        ]
      }
    }
  },
  {
    "id": "05_cabg",
    "schedule": "I",
    "num": 5,
    "label": "Coronary Artery By-Pass Surgery",
    "category": "Cardiac",
    "keywords": "cabg open heart bypass graft coronary artery disease",
    "assessmentPeriod": null,
    "q1": [
      "Exertional chest pain (angina) and shortness of breath",
      "Reduced effort tolerance and chest tightness"
    ],
    "q4": [
      "Coronary Artery Disease treated via open-chest Coronary Artery By-Pass Grafting (CABG)"
    ],
    "q5": {
      "q610": [
        "Coronary Angiogram Report",
        "Coronary Artery By-Pass Surgery Operative Report"
      ],
      "contract": [],
      "ref": [
        "Pre-operative Echocardiogram & ECG Report"
      ]
    },
    "q6": [
      "Open-chest Coronary Artery By-Pass Grafting (CABG) surgery",
      "Post-operative ICU monitoring and cardiac rehabilitation",
      "Long-term antiplatelet and cardiovascular medication"
    ]
  },
  {
    "id": "06_serious_cad",
    "schedule": "I",
    "num": 6,
    "label": "Serious Coronary Artery Disease",
    "category": "Cardiac",
    "keywords": "triple vessel cad rca lad circumflex left main stem 60% stenosis",
    "assessmentPeriod": null,
    "q1": [
      "Recurrent chest pain on exertion and breathlessness",
      "Positive cardiac stress test prompting coronary angiography"
    ],
    "q4": [
      "Serious Coronary Artery Disease with >=60% luminal narrowing in RCA, LAD and Circumflex arteries (or >=60% Left Main Stem)"
    ],
    "q5": {
      "q610": [
        "Coronary Angiogram Report"
      ],
      "contract": [
        "Cardiologist Stenosis Quantification Report (>=60% RCA/LAD/LCx or LMS)"
      ],
      "ref": [
        "ECG & Echocardiogram Report"
      ]
    },
    "q6": [
      "Guideline-directed anti-ischemic and antiplatelet medical therapy",
      "Cardiology follow-up and risk factor management"
    ]
  },
  {
    "id": "07_end_stage_liver",
    "schedule": "I",
    "num": 7,
    "label": "End-Stage Liver Failure",
    "category": "Organ Failure",
    "keywords": "cirrhosis hepatic failure jaundice ascites encephalopathy",
    "assessmentPeriod": null,
    "q1": [
      "Yellowing of eyes and skin (jaundice)",
      "Progressive abdominal distension (ascites) and leg swelling",
      "Confusion, drowsiness and generalized weakness"
    ],
    "q4": [
      "End-Stage Liver Failure with jaundice, ascites and hepatic encephalopathy"
    ],
    "q5": {
      "q610": [
        "Liver Function Test Report",
        "Ultrasound / Histology / CT Scan / MRI of Liver Report",
        "Laboratory Test & Pathology Report",
        "Hepatitis Screening Test Report"
      ],
      "contract": [
        "Clinical Documentation of Permanent Jaundice, Ascites & Hepatic Encephalopathy"
      ],
      "ref": []
    },
    "q6": [
      "Diuretic therapy, paracentesis and lactulose for hepatic encephalopathy",
      "Hepatology inpatient/outpatient supportive management"
    ]
  },
  {
    "id": "08_fulminant_hepatitis",
    "schedule": "I",
    "num": 8,
    "label": "Fulminant Viral Hepatitis",
    "category": "Organ Failure",
    "keywords": "acute viral hepatitis liver necrosis shrinking liver",
    "assessmentPeriod": null,
    "q1": [
      "Rapidly deepening jaundice and dark urine",
      "Severe nausea, vomiting, right upper abdominal pain and lethargy"
    ],
    "q4": [
      "Fulminant Viral Hepatitis with sub-massive / massive hepatic necrosis"
    ],
    "q5": {
      "q610": [],
      "contract": [
        "Abdominal Ultrasound Report (Decreasing Liver Size)",
        "Liver Function Test & Coagulation Profile Report",
        "Liver Histology / Pathology Report (if performed)"
      ],
      "ref": [
        "Viral Hepatitis Serology Panel (HAV, HBV, HCV, HEV)"
      ]
    },
    "q6": [
      "Intensive hepatology supportive care and coagulopathy management",
      "Antiviral therapy and acute liver failure monitoring"
    ]
  },
  {
    "id": "09_coma",
    "schedule": "I",
    "num": 9,
    "label": "Coma",
    "category": "Neurological",
    "keywords": "unconsciousness life support 96 hours neurological deficit",
    "assessmentPeriod": "30 days",
    "q1": [
      "Sudden loss of consciousness and unresponsiveness",
      "Emergency admission requiring intubation and mechanical ventilation"
    ],
    "q4": [
      "Coma requiring continuous life support (>=96 hours) with persistent neurological deficit"
    ],
    "q5": {
      "q610": [
        "CT Scan / MRI of Brain Report",
        "Neurologist Specialist Investigation Report"
      ],
      "contract": [
        "ICU Life Support Chart (>=96 Hours) & 30-Day Neurological Assessment"
      ],
      "ref": [
        "Electroencephalogram (EEG) Report"
      ]
    },
    "q6": [
      "ICU mechanical ventilation and continuous life support",
      "Neuro-intensive care and post-ICU neuro-rehabilitation"
    ]
  },
  {
    "id": "10_benign_brain_tumour",
    "schedule": "I",
    "num": 10,
    "label": "Benign Brain Tumour",
    "category": "Neurological",
    "keywords": "meningioma intracranial tumour neurosurgery craniotomy",
    "assessmentPeriod": null,
    "q1": [
      "Persistent worsening headaches, nausea or vomiting",
      "Seizures, visual changes or progressive focal neurological weakness"
    ],
    "q4": [
      "Life-threatening Benign Brain / Meningeal Tumour causing brain damage"
    ],
    "q5": {
      "q610": [
        "CT Scan / MRI of Brain Report",
        "Histopathology Report",
        "Relevant Specialist Investigation Report"
      ],
      "contract": [
        "Neurologist / Neurosurgeon Confirmation Report"
      ],
      "ref": []
    },
    "q6": [
      "Neurosurgical excision / craniotomy of intracranial tumour",
      "Anticonvulsant therapy, corticosteroid edema control and neuro-rehabilitation"
    ]
  },
  {
    "id": "11_paralysis",
    "schedule": "I",
    "num": 11,
    "label": "Paralysis of Limbs",
    "category": "Neurological",
    "keywords": "paraplegia quadriplegia hemiplegia loss of use limbs",
    "assessmentPeriod": "6 months",
    "q1": [
      "Sudden or progressive loss of motor power and sensation in limbs",
      "Inability to move arms and/or legs following illness or injury"
    ],
    "q4": [
      "Total, permanent and irreversible Paralysis of Limbs"
    ],
    "q5": {
      "q610": [
        "X-Ray / CT Scan / MRI of Brain & Spine Report",
        "Relevant Specialist Investigation Report"
      ],
      "contract": [
        "6-Month Neurological Functional & Motor Deficit Assessment"
      ],
      "ref": [
        "Electromyography (EMG) & Nerve Conduction Study Report"
      ]
    },
    "q6": [
      "Acute spinal / neurological stabilization and medical management",
      "Long-term physical rehabilitation, assistive mobility and supportive care"
    ]
  },
  {
    "id": "12_blindness",
    "schedule": "I",
    "num": 12,
    "label": "Blindness",
    "category": "Sensory & Trauma",
    "keywords": "loss of sight visual acuity 3/60 snellen ophthalmologist",
    "assessmentPeriod": null,
    "q1": [
      "Progressive or sudden severe loss of vision in both eyes",
      "Inability to read or navigate even with corrective lenses"
    ],
    "q4": [
      "Permanent and irreversible Bilateral Blindness (best-corrected visual acuity 3/60 or worse)"
    ],
    "q5": {
      "q610": [
        "Visual Acuity Report on Bilateral Eyes (Snellen Chart)"
      ],
      "contract": [
        "Ophthalmologist Certification Report"
      ],
      "ref": [
        "Fundoscopy / Optical Coherence Tomography (OCT) / Visual Field Report"
      ]
    },
    "q6": [
      "Ophthalmological medical / surgical intervention attempted",
      "Low-vision rehabilitation and specialist follow-up"
    ]
  },
  {
    "id": "13_deafness",
    "schedule": "I",
    "num": 13,
    "label": "Deafness",
    "category": "Sensory & Trauma",
    "keywords": "loss of hearing 80 decibels audiometry ent",
    "assessmentPeriod": null,
    "q1": [
      "Profound bilateral hearing loss and inability to hear speech",
      "Severe auditory impairment following illness or trauma"
    ],
    "q4": [
      "Permanent and irreversible Bilateral Deafness (>80 dB loss across all frequencies)"
    ],
    "q5": {
      "q610": [
        "Pure Tone Audiometry Test Report",
        "Sound Threshold Test Report",
        "Brainstem Auditory Evoked Response (BAER) Report"
      ],
      "contract": [
        "ENT Specialist Certification Report"
      ],
      "ref": []
    },
    "q6": [
      "ENT specialist evaluation and medical management",
      "Auditory rehabilitation / cochlear implant assessment"
    ]
  },
  {
    "id": "14_third_degree_burns",
    "schedule": "I",
    "num": 14,
    "label": "Third Degree Burns",
    "category": "Sensory & Trauma",
    "keywords": "full thickness skin burns 20% tbsa body surface area",
    "assessmentPeriod": null,
    "q1": [
      "Emergency admission following severe thermal / chemical / electrical burn injury",
      "Extensive full-thickness skin burns across body surface"
    ],
    "q4": [
      "Third-Degree (Full-Thickness) Skin Burns covering >=20% Total Body Surface Area"
    ],
    "q5": {
      "q610": [
        "Third Degree Burns Attending Physician Statement (APS)",
        "Total Body Surface Area (TBSA) Assessment Chart"
      ],
      "contract": [],
      "ref": [
        "Burn Unit Discharge Summary & Wound Assessment"
      ]
    },
    "q6": [
      "Burn unit fluid resuscitation, wound debridement and infection control",
      "Split-thickness skin grafting and reconstructive burn care"
    ]
  },
  {
    "id": "15_hiv_transfusion",
    "schedule": "I",
    "num": 15,
    "label": "HIV Infection due to Blood Transfusion",
    "category": "Infectious & Immune",
    "keywords": "human immunodeficiency virus blood transfusion seroconversion",
    "assessmentPeriod": null,
    "q1": [
      "Follow-up testing after medically necessary blood transfusion",
      "Positive HIV screening during post-transfusion clinical workup"
    ],
    "q4": [
      "HIV Infection acquired via medically necessary blood transfusion"
    ],
    "q5": {
      "q610": [
        "HIV Antibody Test by ELISA Method Report",
        "Western Blot Confirmatory Test Report",
        "Statement from Statutory Health Authority Confirming Medically Acquired Source"
      ],
      "contract": [
        "Transfusion Record & Traceability Documentation"
      ],
      "ref": []
    },
    "q6": [
      "Combination antiretroviral therapy (ART) and infectious disease follow-up"
    ]
  },
  {
    "id": "16_full_blown_aids",
    "schedule": "I",
    "num": 16,
    "label": "Full Blown AIDS",
    "category": "Infectious & Immune",
    "keywords": "acquired immunodeficiency syndrome cd4 200 opportunistic infection",
    "assessmentPeriod": null,
    "q1": [
      "Significant unintentional weight loss, persistent fever and fatigue",
      "Recurrent opportunistic infections prompting immunological workup"
    ],
    "q4": [
      "Clinical manifestation of Acquired Immuno-deficiency Syndrome (AIDS) with CD4 <200/uL"
    ],
    "q5": {
      "q610": [
        "HIV Antibody Test (ELISA) & Western Blot Confirmatory Report",
        "CD4 Cell Count Report (<200/uL)",
        "Serial Full Blood Picture Reports",
        "Histopathology / Biopsy Report (if Kaposi Sarcoma / Lymphoma)",
        "CT / MRI Brain Report (if PML)",
        "Sputum AFB & Chest X-Ray Report (if Tuberculosis / Pneumonia)"
      ],
      "contract": [],
      "ref": []
    },
    "q6": [
      "Combination antiretroviral therapy (ART)",
      "Targeted antimicrobial / opportunistic infection treatment and supportive care"
    ]
  },
  {
    "id": "17_end_stage_lung",
    "schedule": "I",
    "num": 17,
    "label": "End-Stage Lung Disease",
    "category": "Organ Failure",
    "keywords": "chronic respiratory failure copd pulmonary fibrosis fev1 oxygen",
    "assessmentPeriod": null,
    "q1": [
      "Severe shortness of breath even at rest",
      "Chronic cough, hypoxia and dependency on supplemental oxygen"
    ],
    "q4": [
      "End-Stage Lung Disease causing chronic respiratory failure"
    ],
    "q5": {
      "q610": [
        "Arterial Blood Gas (ABG) Test Report (PaO2 <=55 mmHg)",
        "Pulmonary Function Test Report (FEV1 <1.0 L)"
      ],
      "contract": [
        "Documentation of Permanent Continuous Oxygen Therapy Requirement"
      ],
      "ref": [
        "High-Resolution CT (HRCT) Thorax / Chest X-Ray Report"
      ]
    },
    "q6": [
      "Long-term continuous home oxygen therapy",
      "Bronchodilators, corticosteroids and pulmonary rehabilitation"
    ]
  },
  {
    "id": "18_encephalitis",
    "schedule": "I",
    "num": 18,
    "label": "Encephalitis",
    "category": "Neurological",
    "keywords": "brain inflammation viral encephalitis adl deficit neurologist",
    "assessmentPeriod": "30 days",
    "q1": [
      "High fever, severe headache, confusion and altered mental state",
      "Seizures or focal neurological deficits prompting urgent admission"
    ],
    "q4": [
      "Severe Encephalitis resulting in permanent functional impairment (>=3 ADLs)"
    ],
    "q5": {
      "q610": [
        "CT Scan / MRI of Brain Report",
        "Activity of Daily Living (ADL) Assessment by Neurologist",
        "Relevant Specialist Investigation Report"
      ],
      "contract": [
        "Neurologist Certification & 30-Day Functional Impairment Assessment"
      ],
      "ref": [
        "Lumbar Puncture (CSF Analysis) & EEG Report"
      ]
    },
    "q6": [
      "Inpatient antiviral / antimicrobial and anti-inflammatory neuro-care",
      "Neuro-rehabilitation and long-term ADL supportive care"
    ]
  },
  {
    "id": "19_major_organ_transplant",
    "schedule": "I",
    "num": 19,
    "label": "Major Organ / Bone Marrow Transplant",
    "category": "Surgery & Transplant",
    "keywords": "heart lung liver kidney pancreas bone marrow hematopoietic stem cell",
    "assessmentPeriod": null,
    "q1": [
      "End-stage organ failure / hematological failure listed for transplantation",
      "Pre-transplant clinical deterioration requiring definitive transplant"
    ],
    "q4": [
      "Receipt of Major Organ (Heart/Lung/Liver/Kidney/Pancreas) or Hematopoietic Bone Marrow Transplant"
    ],
    "q5": {
      "q610": [
        "Transplantation Surgery / Procedure Report",
        "Relevant Pre- & Post-Transplant Specialist Medical Reports"
      ],
      "contract": [
        "Bone Marrow Ablation & Stem Cell Infusion Record (if Bone Marrow)"
      ],
      "ref": [
        "Histocompatibility (HLA) & Organ Function Monitoring Reports"
      ]
    },
    "q6": [
      "Surgical organ transplantation / conditioning ablation and stem cell infusion",
      "Post-transplant immunosuppressive regimen and specialist surveillance"
    ]
  },
  {
    "id": "20_loss_of_speech",
    "schedule": "I",
    "num": 20,
    "label": "Loss of Speech",
    "category": "Sensory & Trauma",
    "keywords": "aphonia vocal cords larynx ent specialist 6 months",
    "assessmentPeriod": "6 months",
    "q1": [
      "Complete inability to produce vocal speech following illness or injury",
      "Persistent voice loss evaluated by ENT specialist"
    ],
    "q4": [
      "Total, permanent and irreversible Loss of Speech due to vocal cord injury / illness"
    ],
    "q5": {
      "q610": [
        "Laryngoscopy Report",
        "Relevant ENT Specialist Investigation Report"
      ],
      "contract": [
        "ENT Confirmation of Organic Vocal Cord Injury/Illness (6-Month Review)"
      ],
      "ref": [
        "Neck / Larynx CT Scan & Speech Pathology Evaluation"
      ]
    },
    "q6": [
      "ENT surgical / medical management of laryngeal pathology",
      "Speech therapy and alternative communication rehabilitation"
    ]
  },
  {
    "id": "21_heart_valve_surgery",
    "schedule": "I",
    "num": 21,
    "label": "Heart Valve Surgery",
    "category": "Cardiac",
    "keywords": "open heart valve replacement repair mitral aortic tricuspid",
    "assessmentPeriod": null,
    "q1": [
      "Progressive exertional dyspnea, fatigue and palpitations",
      "Heart murmur and valve dysfunction identified on cardiac workup"
    ],
    "q4": [
      "Open-heart surgical replacement or repair of cardiac valve(s)"
    ],
    "q5": {
      "q610": [
        "Heart Valve Surgery Operative Report",
        "Echocardiogram Report"
      ],
      "contract": [],
      "ref": [
        "Pre-operative Coronary Angiogram & ECG Report"
      ]
    },
    "q6": [
      "Open-heart cardiac valve replacement / repair surgery",
      "Post-operative anticoagulation and cardiology follow-up"
    ]
  },
  {
    "id": "22_loss_independent_existence",
    "schedule": "I",
    "num": 22,
    "label": "Loss of Independent Existence",
    "category": "Functional & Systemic",
    "keywords": "adl activities of daily living 3 of 6 permanent disability",
    "assessmentPeriod": "6 months",
    "q1": [
      "Progressive inability to perform daily self-care activities independently",
      "Severe physical or functional decline requiring full-time assistance"
    ],
    "q4": [
      "Permanent Loss of Independent Existence (inability to perform >=3 Activities of Daily Living)"
    ],
    "q5": {
      "q610": [
        "Ultrasound / CT Scan / MRI Report",
        "Laboratory Test Report",
        "Activity of Daily Living (ADL) Assessment by Treating Doctor",
        "Relevant Specialist Investigation Report"
      ],
      "contract": [
        "Specialist Confirmation of >=6 Months Permanent ADL Inability"
      ],
      "ref": []
    },
    "q6": [
      "Ongoing medical management of underlying disabling condition",
      "Long-term rehabilitative and daily assisted care"
    ]
  },
  {
    "id": "23_bacterial_meningitis",
    "schedule": "I",
    "num": 23,
    "label": "Bacterial Meningitis",
    "category": "Neurological",
    "keywords": "meninges spinal cord lumbar puncture csf adl 30 days",
    "assessmentPeriod": "30 days",
    "q1": [
      "High fever, severe headache, neck stiffness and photophobia",
      "Altered consciousness or neurological deficit requiring emergency admission"
    ],
    "q4": [
      "Bacterial Meningitis causing permanent functional impairment (>=3 ADLs)"
    ],
    "q5": {
      "q610": [
        "CT Scan / MRI of Brain & Spine Report",
        "Lumbar Puncture (CSF) Test Report"
      ],
      "contract": [
        "Specialist Confirmation & 30-Day ADL Functional Assessment"
      ],
      "ref": [
        "Blood Culture & Inflammatory Marker Reports"
      ]
    },
    "q6": [
      "Intravenous broad-spectrum / targeted antibiotic therapy and neuro-support",
      "Post-acute physical and neurological rehabilitation"
    ]
  },
  {
    "id": "24_major_head_trauma",
    "schedule": "I",
    "num": 24,
    "label": "Major Head Trauma",
    "category": "Sensory & Trauma",
    "keywords": "traumatic brain injury tbi accident adl neurologist 3 months",
    "assessmentPeriod": "3 months",
    "q1": [
      "Accidental physical head injury with loss of consciousness / neurological deficit",
      "Emergency trauma admission following severe head impact"
    ],
    "q4": [
      "Major Head Trauma resulting in permanent functional impairment (>=3 ADLs)"
    ],
    "q5": {
      "q610": [],
      "contract": [
        "Neurologist Verification Report & 3-Month ADL Functional Assessment"
      ],
      "ref": [
        "CT Scan / MRI of Brain Report",
        "Trauma & Neurosurgical Discharge Summary"
      ]
    },
    "q6": [
      "Acute trauma / neurosurgical management and intracranial pressure care",
      "Long-term neuro-rehabilitation and ADL assistance"
    ]
  },
  {
    "id": "25_chronic_aplastic_anaemia",
    "schedule": "I",
    "num": 25,
    "label": "Chronic Aplastic Anaemia",
    "category": "Hematology & Autoimmune",
    "keywords": "bone marrow failure pancytopenia neutropenia thrombocytopenia biopsy",
    "assessmentPeriod": null,
    "q1": [
      "Severe fatigue, pallor, recurrent infections and easy bruising / bleeding",
      "Persistent pancytopenia identified on routine full blood count"
    ],
    "q4": [
      "Chronic Aplastic Anaemia (irreversible bone marrow failure)"
    ],
    "q5": {
      "q610": [
        "Bone Marrow Aspiration & Trephine Biopsy Report",
        "Blood Transfusion Record",
        "Bone Marrow Transplant Report (if applicable)",
        "Full Blood Count Report"
      ],
      "contract": [],
      "ref": [
        "Reticulocyte Count & Viral / Autoimmune Exclusion Panel"
      ]
    },
    "q6": [
      "Regular packed red cell and platelet transfusions",
      "Immunosuppressive therapy / marrow-stimulating agents",
      "Hematopoietic bone marrow transplantation"
    ]
  },
  {
    "id": "26_motor_neuron_disease",
    "schedule": "I",
    "num": 26,
    "label": "Motor Neuron Disease",
    "category": "Neurological",
    "keywords": "als amyotrophic lateral sclerosis progressive bulbar palsy sma pls",
    "assessmentPeriod": null,
    "q1": [
      "Progressive muscle weakness, fasciculations (twitching) and muscle wasting",
      "Slurred speech, swallowing difficulty or limb weakness"
    ],
    "q4": [
      "Motor Neuron Disease with permanent progressive neurological deficit"
    ],
    "q5": {
      "q610": [
        "CT Scan / MRI of Brain & Spine Report",
        "Electromyography (EMG) Report",
        "Nerve Conduction Study Report",
        "Relevant Neurologist Investigation Report"
      ],
      "contract": [
        "Definite Neurologist Diagnosis Report"
      ],
      "ref": []
    },
    "q6": [
      "Disease-modifying neurology medication (e.g., riluzole) and symptom control",
      "Multidisciplinary respiratory, nutritional and mobility support"
    ]
  },
  {
    "id": "27_parkinsons_disease",
    "schedule": "I",
    "num": 27,
    "label": "Parkinson's Disease",
    "category": "Neurological",
    "keywords": "idiopathic parkinson tremor rigidity bradykinesia adl neurologist",
    "assessmentPeriod": null,
    "q1": [
      "Resting tremor, limb stiffness (rigidity) and slowness of movement",
      "Postural instability and progressive difficulty performing daily tasks"
    ],
    "q4": [
      "Idiopathic Parkinson's Disease with progressive impairment and >=3 ADL inability"
    ],
    "q5": {
      "q610": [
        "CT Scan / MRI of Brain Report",
        "Activity of Daily Living (ADL) Assessment by Neurologist",
        "Relevant Neurologist Investigation Report"
      ],
      "contract": [
        "Neurologist Confirmation of Idiopathic Etiology & Medication Response"
      ],
      "ref": []
    },
    "q6": [
      "Dopaminergic / antiparkinsonian pharmacotherapy",
      "Physiotherapy, occupational therapy and assisted daily care"
    ]
  },
  {
    "id": "28_alzheimers_dementia",
    "schedule": "I",
    "num": 28,
    "label": "Alzheimer's Disease / Severe Dementia",
    "category": "Neurological",
    "keywords": "organic brain disorder cognitive decline memory loss supervision",
    "assessmentPeriod": null,
    "q1": [
      "Progressive memory loss, disorientation and cognitive deterioration",
      "Impaired judgment and inability to manage personal safety without supervision"
    ],
    "q4": [
      "Alzheimer's Disease / Severe Dementia due to irreversible organic brain disorder"
    ],
    "q5": {
      "q610": [
        "CT Scan / MRI of Brain Report",
        "Relevant Neurologist Investigation Report"
      ],
      "contract": [
        "Clinical Cognitive Evaluation & Neurologist Confirmation Report"
      ],
      "ref": [
        "Neuropsychological / MMSE / MoCA Assessment Report"
      ]
    },
    "q6": [
      "Cognitive-enhancing medication and neurological management",
      "Continuous caregiver supervision and structured supportive care"
    ]
  },
  {
    "id": "29_muscular_dystrophy",
    "schedule": "I",
    "num": 29,
    "label": "Muscular Dystrophy",
    "category": "Neurological",
    "keywords": "hereditary muscle weakness emg muscle biopsy neurologist",
    "assessmentPeriod": null,
    "q1": [
      "Progressive proximal muscle weakness and difficulty walking or climbing stairs",
      "Loss of muscle bulk with intact sensation"
    ],
    "q4": [
      "Muscular Dystrophy confirmed by neurologist, EMG and muscle biopsy"
    ],
    "q5": {
      "q610": [
        "Electromyography (EMG) Report",
        "Muscle Biopsy Report"
      ],
      "contract": [
        "Neurologist Clinical Confirmation (Intact Sensory Function)"
      ],
      "ref": [
        "Serum Creatine Kinase (CK) & Genetic Testing Report"
      ]
    },
    "q6": [
      "Corticosteroid / supportive neuromuscular therapy",
      "Cardiopulmonary monitoring and physical rehabilitation"
    ]
  },
  {
    "id": "30_surgery_to_aorta",
    "schedule": "I",
    "num": 30,
    "label": "Surgery to Aorta",
    "category": "Surgery & Transplant",
    "keywords": "thoracotomy laparotomy aortic aneurysm dissection obstruction",
    "assessmentPeriod": null,
    "q1": [
      "Severe tearing chest or abdominal pain",
      "Aortic aneurysm / dissection detected on vascular imaging"
    ],
    "q4": [
      "Open surgical repair of Thoracic / Abdominal Aorta via thoracotomy or laparotomy"
    ],
    "q5": {
      "q610": [
        "Aorta Surgery Operative Report",
        "All Relevant Cardiovascular Investigation Reports"
      ],
      "contract": [],
      "ref": [
        "CT Aortogram / Echocardiogram Report"
      ]
    },
    "q6": [
      "Open thoracotomy / laparotomy aortic graft repair surgery",
      "Intensive post-operative blood pressure control and vascular follow-up"
    ]
  },
  {
    "id": "31_multiple_sclerosis",
    "schedule": "I",
    "num": 31,
    "label": "Multiple Sclerosis",
    "category": "Neurological",
    "keywords": "demyelinating relapse remission optic neuritis motor sensory 6 months",
    "assessmentPeriod": "6 months",
    "q1": [
      "Relapsing episodes of numbness, limb weakness or visual blurring",
      "Balance disturbance and sensory deficits over multiple episodes"
    ],
    "q4": [
      "Multiple Sclerosis with documented exacerbations, remissions and >=6-month deficits"
    ],
    "q5": {
      "q610": [
        "CT Scan / MRI of Brain & Spine Report",
        "Nerve Conduction Study / Evoked Potentials Report",
        "Lumbar Puncture (CSF Oligoclonal Bands) Test Report"
      ],
      "contract": [
        "Neurologist Confirmation of Relapsing Motor/Sensory Deficits (>=6 Months)"
      ],
      "ref": []
    },
    "q6": [
      "High-dose corticosteroid relapse therapy and disease-modifying therapy (DMT)",
      "Neuro-rehabilitation and symptom management"
    ]
  },
  {
    "id": "32_primary_pah",
    "schedule": "I",
    "num": 32,
    "label": "Primary Pulmonary Arterial Hypertension",
    "category": "Cardiac",
    "keywords": "pulmonary hypertension right ventricular enlargement nyha iii iv catheterization",
    "assessmentPeriod": null,
    "q1": [
      "Progressive exertional shortness of breath, fatigue and dizziness / syncope",
      "Marked limitation of ordinary physical activity"
    ],
    "q4": [
      "Primary Pulmonary Arterial Hypertension with right ventricular enlargement (NYHA Class III/IV)"
    ],
    "q5": {
      "q610": [
        "Cardiac Catheterization Report",
        "Echocardiogram Report"
      ],
      "contract": [
        "NYHA Class III / IV Functional Impairment Assessment"
      ],
      "ref": [
        "CT Pulmonary Angiogram & Pulmonary Function Test Report"
      ]
    },
    "q6": [
      "Targeted pulmonary vasodilator therapy and diuretics",
      "Specialist cardiology / pulmonary hypertension clinic care"
    ]
  },
  {
    "id": "33_medullary_cystic_disease",
    "schedule": "I",
    "num": 33,
    "label": "Medullary Cystic Disease",
    "category": "Organ Failure",
    "keywords": "nephronophthisis hereditary kidney cysts tubular atrophy renal biopsy",
    "assessmentPeriod": null,
    "q1": [
      "Excessive urination (polyuria), thirst, fatigue and pallor",
      "Progressive decline in kidney function and anemia"
    ],
    "q4": [
      "Medullary Cystic Disease of the kidney progressing to chronic renal failure"
    ],
    "q5": {
      "q610": [
        "Kidney Biopsy Report",
        "Renal Function Test Report (including eGFR)",
        "Full Blood Count Report",
        "Urinalysis Report",
        "Ultrasound / CT Scan of Kidneys Report",
        "Copy of Kidney Dialysis Consultation Card (if applicable)"
      ],
      "contract": [],
      "ref": []
    },
    "q6": [
      "Sodium/electrolyte supplementation, anemia correction and renal protection",
      "Renal replacement therapy (dialysis) and nephrology care"
    ]
  },
  {
    "id": "34_cardiomyopathy",
    "schedule": "I",
    "num": 34,
    "label": "Cardiomyopathy",
    "category": "Cardiac",
    "keywords": "heart failure ventricular dysfunction nyha iii iv echocardiogram",
    "assessmentPeriod": null,
    "q1": [
      "Shortness of breath on mild exertion or lying flat (orthopnea)",
      "Ankle swelling, fatigue and reduced exercise tolerance"
    ],
    "q4": [
      "Cardiomyopathy with permanently impaired ventricular function (NYHA Class III/IV)"
    ],
    "q5": {
      "q610": [
        "ECG Report",
        "Cardiac Catheterization Report",
        "Echocardiogram Report"
      ],
      "contract": [
        "Cardiologist Confirmation of NYHA Class III / IV Impairment"
      ],
      "ref": []
    },
    "q6": [
      "Guideline-directed heart failure pharmacotherapy",
      "Device therapy (ICD / CRT) and cardiology specialist follow-up"
    ]
  },
  {
    "id": "35_sle_lupus_nephritis",
    "schedule": "I",
    "num": 35,
    "label": "Systemic Lupus Erythematosus with Severe Kidney Complications",
    "category": "Hematology & Autoimmune",
    "keywords": "sle lupus nephritis type iii iv v renal biopsy rheumatologist",
    "assessmentPeriod": null,
    "q1": [
      "Joint pain, skin rash, fatigue and frothy urine / leg swelling",
      "Proteinuria and declining kidney function in known or newly diagnosed SLE"
    ],
    "q4": [
      "Systemic Lupus Erythematosus with WHO Type III / IV / V Lupus Nephritis"
    ],
    "q5": {
      "q610": [],
      "contract": [
        "Renal Biopsy Report (WHO Type III, IV or V Lupus Nephritis)",
        "Rheumatologist Definite SLE Confirmation Report"
      ],
      "ref": [
        "Autoimmune Serology (ANA, Anti-dsDNA, Complement C3/C4) Report",
        "Renal Function & 24-Hour Urine Protein / Urinalysis Report"
      ]
    },
    "q6": [
      "High-dose corticosteroids and immunosuppressive induction / maintenance therapy",
      "Joint rheumatology and nephrology specialist management"
    ]
  },
  {
    "id": "36_occupational_hiv",
    "schedule": "I",
    "num": 36,
    "label": "Occupationally Acquired HIV Infection",
    "category": "Infectious & Immune",
    "keywords": "needlestick medical staff healthcare worker seroconversion 7 days 6 months",
    "assessmentPeriod": null,
    "q1": [
      "Occupational needlestick or sharps / splash exposure during clinical duties",
      "Follow-up seroconversion testing after reported workplace exposure"
    ],
    "q4": [
      "Occupationally Acquired HIV Infection following documented workplace accident"
    ],
    "q5": {
      "q610": [
        "Baseline Negative HIV Blood Test Report (within 7 days of accident)",
        "Follow-up HIV Serology Test Report (within 6 months of accident)",
        "Confirmatory Statement from Statutory Health Authority"
      ],
      "contract": [
        "Incident Report (reported within 30 days) & MOH Medical Staff Registration"
      ],
      "ref": []
    },
    "q6": [
      "Post-exposure evaluation followed by combination antiretroviral therapy (ART)"
    ]
  },
  {
    "id": "37_brain_surgery",
    "schedule": "I",
    "num": 37,
    "label": "Brain Surgery",
    "category": "Surgery & Transplant",
    "keywords": "craniotomy general anesthesia neurosurgery intracranial",
    "assessmentPeriod": null,
    "q1": [
      "Neurological symptoms (headaches, seizures or focal deficits) requiring surgery",
      "Intracranial pathology identified on brain imaging"
    ],
    "q4": [
      "Brain Surgery performed via craniotomy under general anesthesia"
    ],
    "q5": {
      "q610": [
        "Brain Surgery Operative Report (confirming Craniotomy)",
        "CT Scan / MRI of Brain Report",
        "Relevant Neurosurgical Investigation Report"
      ],
      "contract": [],
      "ref": [
        "Histopathology Report (if lesion excised)"
      ]
    },
    "q6": [
      "Open craniotomy brain surgery under general anesthesia",
      "Post-operative neurosurgical ICU monitoring and rehabilitation"
    ]
  },
  {
    "id": "38_terminal_illness",
    "schedule": "I",
    "num": 38,
    "label": "Terminal Illness",
    "category": "Functional & Systemic",
    "keywords": "life expectancy 12 months palliative care pain relief",
    "assessmentPeriod": null,
    "q1": [
      "Advanced progressive illness no longer responding to active curative treatment",
      "Transition to palliative symptom and pain management"
    ],
    "q4": [
      "Terminal Illness with life expectancy of 12 months or less"
    ],
    "q5": {
      "q610": [
        "All Relevant Specialist Investigation & Staging Reports"
      ],
      "contract": [
        "Written Specialist Confirmation of <=12 Months Prognosis & Palliative Status"
      ],
      "ref": []
    },
    "q6": [
      "Palliative care and pain relief management only (active curative treatment ceased)"
    ]
  },
  {
    "id": "39_apallic_syndrome",
    "schedule": "I",
    "num": 39,
    "label": "Apallic Syndrome",
    "category": "Neurological",
    "keywords": "persistent vegetative state brain cortex necrosis brainstem intact",
    "assessmentPeriod": "1 month",
    "q1": [
      "Severe brain injury / hypoxic event resulting in unresponsive wakefulness",
      "Lack of cortical awareness with preserved brainstem reflexes"
    ],
    "q4": [
      "Apallic Syndrome (universal necrosis of brain cortex with intact brainstem)"
    ],
    "q5": {
      "q610": [],
      "contract": [
        "Consultant Neurologist Confirmation Report (Documented >=1 Month)"
      ],
      "ref": [
        "MRI / CT Scan of Brain Report",
        "Electroencephalogram (EEG) Report"
      ]
    },
    "q6": [
      "Long-term neurological nursing, nutritional support and airway care"
    ]
  },
  {
    "id": "40_chronic_pancreatitis",
    "schedule": "I",
    "num": 40,
    "label": "Chronic Relapsing Pancreatitis",
    "category": "Organ Failure",
    "keywords": "pancreatitis 3 attacks malabsorption enzyme replacement ercp",
    "assessmentPeriod": null,
    "q1": [
      "Recurrent severe epigastric abdominal pain radiating to the back",
      "Steatorrhea, malabsorption and unintentional weight loss"
    ],
    "q4": [
      "Chronic Relapsing Pancreatitis (>3 attacks) with permanent pancreatic insufficiency"
    ],
    "q5": {
      "q610": [],
      "contract": [
        "Endoscopic Retrograde Cholangiopancreatography (ERCP) Report",
        "Consultant Gastroenterologist Diagnosis Report"
      ],
      "ref": [
        "CT / MRI / Endoscopic Ultrasound of Pancreas Report",
        "Serum Amylase / Lipase & Fecal Elastase Reports"
      ]
    },
    "q6": [
      "Lifelong pancreatic enzyme replacement therapy (PERT) and nutritional support",
      "Gastroenterology follow-up and pain management"
    ]
  },
  {
    "id": "41_cjd",
    "schedule": "I",
    "num": 41,
    "label": "Creutzfeldt-Jakob Disease (Mad Cow Disease)",
    "category": "Neurological",
    "keywords": "prion cjd variant cjd rapidly progressive dementia myoclonus 6 months",
    "assessmentPeriod": "6 months",
    "q1": [
      "Rapidly progressive cognitive decline, memory loss and behavioral change",
      "Myoclonus (muscle jerks), ataxia and visual or speech disturbance"
    ],
    "q4": [
      "Creutzfeldt-Jakob Disease (CJD / vCJD) with permanent >=3 ADL inability"
    ],
    "q5": {
      "q610": [],
      "contract": [
        "Consultant Neurologist Confirmation (>=6 Months Documentation)",
        "Electroencephalography (EEG) & Cerebrospinal Fluid (CSF) Reports",
        "CT Scan & MRI of Brain Reports"
      ],
      "ref": [
        "CSF 14-3-3 Protein / RT-QuIC Prion Assay Report"
      ]
    },
    "q6": [
      "Neurological symptom control and full-time supportive nursing care"
    ]
  },
  {
    "id": "42_elephantiasis",
    "schedule": "I",
    "num": 42,
    "label": "Elephantiasis",
    "category": "Infectious & Immune",
    "keywords": "filariasis microfilariae lymphatic obstruction lymphedema adl",
    "assessmentPeriod": null,
    "q1": [
      "Progressive massive swelling and skin thickening of limbs / body tissues",
      "Severe mobility limitation and inability to perform daily self-care"
    ],
    "q4": [
      "Elephantiasis secondary to filariasis with lymphatic obstruction and >=3 ADL inability"
    ],
    "q5": {
      "q610": [],
      "contract": [
        "Laboratory Confirmation of Microfilariae",
        "Infectious Disease Specialist Confirmation & ADL Assessment"
      ],
      "ref": [
        "Filarial Antigen / Antibody Serology & Lymphatic Ultrasound Report"
      ]
    },
    "q6": [
      "Antifilarial antiparasitic therapy and skin/wound hygiene",
      "Compression lymphedema management and supportive rehabilitation"
    ]
  },
  {
    "id": "43_poliomyelitis",
    "schedule": "I",
    "num": 43,
    "label": "Poliomyelitis",
    "category": "Infectious & Immune",
    "keywords": "poliovirus limb paralysis respiratory paralysis 3 months",
    "assessmentPeriod": "3 months",
    "q1": [
      "Acute febrile illness followed by asymmetric flaccid limb or respiratory weakness",
      "Persistent muscle paralysis requiring neurological evaluation"
    ],
    "q4": [
      "Poliomyelitis with confirmed poliovirus and >=3-month limb / respiratory paralysis"
    ],
    "q5": {
      "q610": [],
      "contract": [
        "Laboratory Identification of Poliovirus Report",
        "Neurological Assessment of Persistent Paralysis (>=3 Months)"
      ],
      "ref": [
        "Lumbar Puncture (CSF) & Electromyography (EMG) Report"
      ]
    },
    "q6": [
      "Acute respiratory and supportive medical care",
      "Long-term physical therapy, orthotics and neuromuscular rehabilitation"
    ]
  },
  {
    "id": "44_progressive_scleroderma",
    "schedule": "I",
    "num": 44,
    "label": "Progressive Scleroderma",
    "category": "Hematology & Autoimmune",
    "keywords": "systemic sclerosis diffuse fibrosis heart lung kidney biopsy serology",
    "assessmentPeriod": null,
    "q1": [
      "Progressive skin tightening/thickening, Raynaud's phenomenon and fatigue",
      "Shortness of breath, palpitations or renal dysfunction from visceral involvement"
    ],
    "q4": [
      "Progressive Systemic Scleroderma with visceral (heart, lung or kidney) involvement"
    ],
    "q5": {
      "q610": [],
      "contract": [
        "Skin / Tissue Biopsy Report",
        "Autoimmune Serology Panel Report"
      ],
      "ref": [
        "HRCT Thorax & Pulmonary Function Test Report",
        "Echocardiogram & Renal Function Test Report"
      ]
    },
    "q6": [
      "Immunosuppressive and antifibrotic systemic therapy",
      "Organ-specific cardiopulmonary / renal management"
    ]
  },
  {
    "id": "45_chronic_autoimmune_hepatitis",
    "schedule": "I",
    "num": 45,
    "label": "Chronic Autoimmune Hepatitis",
    "category": "Hematology & Autoimmune",
    "keywords": "autoimmune liver biopsy ana asma lkm hypergammaglobulinaemia 6 months",
    "assessmentPeriod": "6 months",
    "q1": [
      "Persistent fatigue, jaundice, right upper quadrant discomfort and dark urine",
      "Elevated liver transaminases and serum globulins on blood workup"
    ],
    "q4": [
      "Chronic Autoimmune Hepatitis on continuous immunosuppressive therapy (>=6 months)"
    ],
    "q5": {
      "q610": [],
      "contract": [
        "Liver Biopsy Histopathology Report",
        "Auto-Antibody Panel (ANA, ASMA, Anti-Actin, LKM-1, LC1, SLA/LP)",
        "Serum Globulin / Hypergammaglobulinaemia & Liver Function Report",
        "Gastroenterologist / Hepatologist Confirmation (>=6 Months Immunosuppression)"
      ],
      "ref": []
    },
    "q6": [
      "Continuous immunosuppressive therapy (corticosteroids / azathioprine) >=6 months",
      "Regular hepatology monitoring and liver function surveillance"
    ]
  },
  {
    "id": "46_crohns_disease_fistula",
    "schedule": "I",
    "num": 46,
    "label": "Crohn's Disease with Fistula",
    "category": "Organ Failure",
    "keywords": "inflammatory bowel disease stricture obstruction fistula bowel resection",
    "assessmentPeriod": null,
    "q1": [
      "Chronic abdominal pain, persistent diarrhea, weight loss and fever",
      "Hospitalization for intestinal obstruction and enteral fistula symptoms"
    ],
    "q4": [
      "Severe Crohn's Disease complicated by stricture, bowel fistula and bowel resection"
    ],
    "q5": {
      "q610": [],
      "contract": [
        "Histopathology Report Confirming Crohn's Disease",
        "Bowel Segment Resection Operative & Hospital Admission Report"
      ],
      "ref": [
        "Colonoscopy & CT / MR Enterography Report"
      ]
    },
    "q6": [
      "Surgical bowel segment resection and fistula repair",
      "Biologic / immunomodulator maintenance therapy and gastroenterology care"
    ]
  },
  {
    "id": "47_severe_eisenmengers",
    "schedule": "I",
    "num": 47,
    "label": "Severe Eisenmenger's Syndrome",
    "category": "Cardiac",
    "keywords": "reversed bidirectional shunt pulmonary hypertension nyha iv cardiologist",
    "assessmentPeriod": null,
    "q1": [
      "Severe breathlessness even at rest, cyanosis (bluish skin) and fatigue",
      "Inability to perform any physical activity without discomfort"
    ],
    "q4": [
      "Severe Eisenmenger's Syndrome with NYHA Class IV physical impairment"
    ],
    "q5": {
      "q610": [],
      "contract": [
        "Cardiologist Confirmation of Reversed / Bidirectional Shunt & NYHA Class IV"
      ],
      "ref": [
        "Echocardiogram & Cardiac Catheterization Report",
        "Pulse Oximetry / Arterial Blood Gas & Full Blood Count Report"
      ]
    },
    "q6": [
      "Specialist adult congenital cardiology / pulmonary hypertension therapy",
      "Oxygen support, anticoagulation assessment and activity restriction"
    ]
  },
  {
    "id": "48_angioplasty",
    "schedule": "II",
    "num": 1,
    "label": "Angioplasty & Other Invasive Treatments for CAD",
    "category": "Schedule II (Advance)",
    "keywords": "pci stent balloon angioplasty atherectomy laser coronary artery",
    "assessmentPeriod": null,
    "q1": [
      "Exertional chest pain (angina) or positive cardiac ischemia test",
      "Coronary artery narrowing detected requiring catheter intervention"
    ],
    "q4": [
      "First-time Coronary Artery Balloon Angioplasty / Stent insertion for CAD"
    ],
    "q5": {
      "q610": [
        "Coronary Angiogram Report",
        "Angioplasty Surgery / Stent / Laser Treatment Report"
      ],
      "contract": [],
      "ref": [
        "ECG & Troponin / Cardiac Biomarker Report"
      ]
    },
    "q6": [
      "Percutaneous Coronary Intervention (PCI) with balloon angioplasty / stenting",
      "Dual antiplatelet therapy (DAPT) and cardiology follow-up"
    ]
  }
];
