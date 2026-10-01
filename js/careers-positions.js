/* Kabarnit Pro-Tech — Open position data, keyed by URL slug (?role=) */

window.KABARNIT_POSITIONS = {
  'embedded-systems-engineer': {
    title: 'Embedded Systems Engineer',
    location: 'Israel · On-site',
    type: 'Full-time',
    summary: 'Design and integrate embedded hardware and firmware for our mobile surveillance and drone systems.',
    about: "Desert Bird's command station and its connected sensors depend on tightly integrated embedded hardware and firmware. As our Embedded Systems Engineer, you'll own the low-level systems that keep video, power, and communications running reliably in the field — from board bring-up to the drivers that connect cameras, storage, and radios to our operational software.",
    responsibilities: [
      'Design, bring up, and debug embedded hardware for field-deployed systems',
      'Develop and maintain firmware for video capture, power management, and communications interfaces',
      'Integrate third-party sensors, cameras, and radios at the driver and protocol level',
      'Work closely with software and field teams to diagnose issues found during real deployments',
      'Document hardware interfaces and firmware behavior for the wider engineering team'
    ],
    requirements: [
      '3+ years of experience in embedded systems or firmware development',
      'Strong C/C++ skills and comfort working close to the hardware',
      'Experience with Linux-based embedded platforms',
      'Familiarity with video, storage, or RF/communications interfaces is a plus',
      'Willingness to travel occasionally to support field testing'
    ]
  },
  'computer-vision-engineer': {
    title: 'Computer Vision Engineer',
    location: 'Israel · On-site',
    type: 'Full-time',
    summary: 'Develop and optimize real-time video processing and detection pipelines for field-deployed systems.',
    about: "Our AI object detection pipeline — identifying humans, vehicles, trucks, motorcycles, and more in real time — runs directly on field hardware under real-world conditions. As our Computer Vision Engineer, you'll build and optimize the models and pipelines that turn raw video from Desert Bird and ORION into operationally useful, real-time detections.",
    responsibilities: [
      'Develop, train, and optimize real-time object detection and tracking models',
      'Build efficient video processing pipelines that run reliably on embedded hardware',
      'Tune models for accuracy and performance across varied lighting, terrain, and weather conditions',
      'Integrate detection output with the operations table, live video overlays, and mapping systems',
      'Collaborate with field teams to validate performance against real operational footage'
    ],
    requirements: [
      '3+ years of experience in computer vision or applied machine learning',
      'Strong Python skills, with experience in PyTorch or TensorFlow',
      'Experience deploying models on embedded or resource-constrained hardware',
      'Familiarity with real-time video pipelines (e.g., GStreamer, OpenCV, or similar)',
      'Experience with object detection architectures (e.g., YOLO or comparable) is a plus'
    ]
  },
  'field-operations-specialist': {
    title: 'Field Operations Specialist',
    location: 'Israel · Field',
    type: 'Full-time',
    summary: 'Support deployment, training, and operational use of our systems with clients in the field.',
    about: "Our systems are built from accumulated field experience, and that connection to real operational use doesn't stop at deployment. As a Field Operations Specialist, you'll work directly with clients to deploy, train on, and support Desert Bird and ORION in the field — making sure every system performs when it matters.",
    responsibilities: [
      'Deploy and configure systems on-site for client operations',
      'Train operators on system use, from initial setup to advanced features',
      'Provide hands-on field support during missions, exercises, and demonstrations',
      'Gather operational feedback and relay it to the engineering team',
      'Maintain and troubleshoot deployed systems in demanding field environments'
    ],
    requirements: [
      'Prior operational, military, or field-technical experience',
      'Comfortable working in demanding field environments',
      'Strong communication and training skills',
      'Willingness to travel extensively, including to client sites',
      'Technical aptitude with hardware and software systems'
    ]
  }
};
