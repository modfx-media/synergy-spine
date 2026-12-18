export type ExpandedBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] };

export type ExpandedCopy = { blocks: ExpandedBlock[]; faqs: { q: string; a: string }[] };

export const EXPANDED_SERVICE_COPY: Record<string, ExpandedCopy> = {
  "back-pain": {
    blocks: [
      {
        type: "p",
        text: "Low- and mid-back pain is one of the most common reasons people come see us. Whether you are experiencing a dull, constant ache or a sudden sharp jolt, our goal is to identify the underlying cause rather than just treating symptoms. We assess the joints, discs, and muscles involved, then combine adjustments, mobility work, and simple home care to get you moving again.",
      },
      {
        type: "h2",
        text: "What back pain usually is, and acute versus chronic",
      },
      {
        type: "p",
        text: "Back pain varies widely in how it starts and how long it lasts. Acute back pain comes on suddenly and usually lasts from a few days to a few weeks. If the discomfort persists for more than three months, it is considered chronic. While most back pain resolves on its own over time, staying in bed for more than one or two days can make it worse.",
      },
      {
        type: "h2",
        text: "What brings people in for back pain",
      },
      {
        type: "ul",
        items: [
          "Sudden onset low-back pain",
          "Chronic back stiffness and soreness",
          "Pain from lifting, sitting, or long drives",
          "Disc-related pain and sciatica",
          "Post-pregnancy and postural back pain",
        ],
      },
      {
        type: "p",
        text: "We look for the cause of your specific pattern. For example, if you have [sciatica treatment](/services/chiropractic/radiating-leg-feet-pain/) concerns, we assess the joints, discs, and muscles involved. Our approach is evidence-based.",
      },
      {
        type: "h2",
        text: "How we assess low- and mid-back pain",
      },
      {
        type: "p",
        text: "Your care begins with an orthopedic and neurological exam. We do not guess. If the exam suggests a medical driver may be involved, we coordinate with your physician and refer for imaging or labs when appropriate.",
      },
      {
        type: "h2",
        text: "Care for back pain at Synergy",
      },
      {
        type: "p",
        text: "The visit starts with the exam. Then we provide adjustments plus targeted soft-tissue therapy to address joint function and muscle tone. We also incorporate home stretches and lifting tips into your routine. Finally, we provide a clear plan with milestones, with no open-ended care.",
      },
      {
        type: "h2",
        text: "Back pain home care: what helps and what makes it worse",
      },
      {
        type: "table",
        head: ["Often helps", "What to know"],
        rows: [
          [
            "Over-the-counter pain relievers and resting",
            "Most back pain goes away on its own, though it may take a while",
          ],
          [
            "Hot or cold packs and exercise",
            "Treatment depends on the kind of pain and its cause",
          ],
          [
            "Staying in bed for more than 1 or 2 days",
            "Can make back pain worse",
          ],
        ],
      },
      {
        type: "p",
        text: "Hot or cold packs and exercise are among the treatments used for back pain, depending on the kind of pain and its cause.",
      },
      {
        type: "h2",
        text: "When back pain needs a medical provider",
      },
      {
        type: "p",
        text: "If your back pain is severe, follows a recent injury, or does not improve after three days, you should contact a health care provider. If a medical driver may be involved, we coordinate with your physician.",
      },
      {
        type: "h2",
        text: "Planning back pain care and booking",
      },
      {
        type: "p",
        text: "To book, call (505) 891-2280 or use the Book Appointment button. The office is at 1453 Rio Rancho Blvd, Suite 2, Rio Rancho, NM 87124.",
      },
    ],
    faqs: [
      {
        q: "How long does acute back pain usually last?",
        a: "Acute back pain typically lasts from a few days to a few weeks. It is distinct from chronic pain, which persists for more than three months.",
      },
      {
        q: "Does Synergy treat sciatica?",
        a: "Yes, we assess disc-related pain and sciatica. We evaluate the joints and nerves involved to determine if adjustments or other therapies are appropriate for your specific case.",
      },
      {
        q: "Is back pain always mechanical?",
        a: "Not always. We coordinate with physicians if medical conditions may be driving the pain. We refer for imaging or labs when needed to avoid guessing.",
      },
    ],
  },
  "headaches": {
    blocks: [
      {
        type: "p",
        text: "Most headaches have a mechanical driver: tension in the upper neck, jaw, or shoulders. Careful cervical adjustments and soft-tissue work can restore normal motion and take pressure off the nerves that trigger headache pain. Synergy Spine and Nerve Center focuses on identifying these physical causes rather than just managing symptoms.",
      },
      {
        type: "h2",
        text: "Tension and neck-driven headaches: where they come from",
      },
      {
        type: "p",
        text: "The most common type of headache is a tension headache. These often arise from tight muscles in the shoulders, neck, scalp, and jaw. Cervicogenic headaches are headaches driven by the neck.",
      },
      {
        type: "p",
        text: "Tension-type and cervicogenic headaches are often linked to poor posture, prolonged screen use, and high stress levels.",
      },
      {
        type: "h2",
        text: "Headache patterns patients describe",
      },
      {
        type: "p",
        text: "Patients often report headaches that return after medication wears off. Others describe headaches from posture, screens, or stress. Some patients experience headaches following minor auto accidents.",
      },
      {
        type: "h2",
        text: "The headache exam: neck, jaw and upper back",
      },
      {
        type: "p",
        text: "Evaluation begins with a focused exam of the neck, jaw, and upper back. This clinical approach looks for the cause of a problem rather than chasing symptoms.",
      },
      {
        type: "p",
        text: "A critical part of this exam is screening for red flags that need medical referral. The clinic coordinates with the patient's physician when a medical driver may be involved. We refer for imaging or labs when the exam says we should not guess.",
      },
      {
        type: "h2",
        text: "How headache care works here",
      },
      {
        type: "p",
        text: "Care involves specific adjustments and muscle release work. Cervical adjustments aim to restore normal motion, while soft-tissue techniques address tight muscles in the neck and shoulders.",
      },
      {
        type: "p",
        text: "Guidance on triggers, hydration, and desk setup is provided to help patients manage their daily habits. For those with significant muscle tension, [medical massage](/services/massage/medical-massage/) may be part of the plan.",
      },
      {
        type: "h2",
        text: "Headache triggers and daily habits",
      },
      {
        type: "p",
        text: "Lifestyle factors play a significant role in headache frequency. Working too much, insufficient sleep, missed meals, and alcohol use can increase the likelihood of tension headaches. Stress, depression, or anxiety are also common contributors to muscle tightness.",
      },
      {
        type: "p",
        text: "Headaches can also come from posture, screens, or stress. Our guidance covers triggers, hydration, and desk setup.",
      },
      {
        type: "h2",
        text: "Headache warning signs that need medical care",
      },
      {
        type: "p",
        text: "Not all headaches require a doctor's attention, but sometimes headaches warn of a more serious disorder. It is important to recognize when symptoms indicate a need for immediate medical evaluation rather than chiropractic care.",
      },
      {
        type: "table",
        head: ["Warning sign", "What to do"],
        rows: [
          [
            "Sudden, severe headaches",
            "Let your health care provider know",
          ],
          [
            "Headache after a blow to your head",
            "Get medical help right away",
          ],
          [
            "Headache with stiff neck, fever, confusion, loss of consciousness, or pain in the eye or ear",
            "Get medical help right away",
          ],
        ],
      },
      {
        type: "h2",
        text: "Getting started with headache care",
      },
      {
        type: "p",
        text: "Patients from Rio Rancho, Albuquerque, Corrales, and Bernalillo can schedule an evaluation at Synergy Spine and Nerve Center. The clinic is located at 1453 Rio Rancho Blvd, Suite 2. Phone: (505) 891-2280.",
      },
      {
        type: "p",
        text: "Consult with Dr. Brad Fackrell for a focused assessment of your neck and jaw. If you are interested in general preventive care, you may also review our [wellness](/services/chiropractic/wellness/) services. To schedule, call (505) 891-2280 or use the Book Appointment button.",
      },
    ],
    faqs: [
      {
        q: "Can chiropractic care help with headaches caused by computer work?",
        a: "Yes, if the headache is driven by mechanical factors like poor posture or neck tension. The clinic evaluates the neck, jaw, and upper back to identify restrictions and provides adjustments and guidance on desk setup to address these physical drivers.",
      },
      {
        q: "What is a cervicogenic headache?",
        a: "A cervicogenic headache is a neck-driven headache. Careful cervical adjustments and soft-tissue work can restore normal motion.",
      },
      {
        q: "Do you refer for medical care if my headache has warning signs?",
        a: "Yes. The clinic screens for red flags such as sudden severe pain, headaches after head trauma, or symptoms like fever or confusion. If these are present, Dr. Brad Fackrell coordinates with your physician and refers for appropriate medical evaluation.",
      },
      {
        q: "How does stress relate to headaches at the clinic?",
        a: "Stress often causes tightness in the shoulders, neck, and jaw. The clinic addresses this by performing soft-tissue work and adjustments to release tension, and provides guidance on triggers, hydration, and desk setup.",
      },
    ],
  },
  "migraine": {
    blocks: [
      {
        type: "p",
        text: "Migraine is complex, but many patients find real relief when the mechanical piece is addressed. We work alongside your medical team to reduce cervical spine irritation, calm the nervous system, and identify lifestyle triggers.",
      },
      {
        type: "h2",
        text: "What a migraine is",
      },
      {
        type: "p",
        text: "A migraine is a recurring headache that causes moderate to severe pain. This pain often throbs or pulses and can feel concentrated on one side of the head. It is not simply a standard tension headache. You may experience nausea, weakness, or heightened sensitivity to your environment during an attack.",
      },
      {
        type: "h2",
        text: "Migraine phases and symptoms",
      },
      {
        type: "p",
        text: "Migraines often occur in distinct phases. The following table outlines what people typically notice during each stage.",
      },
      {
        type: "table",
        head: ["Phase", "What people may notice"],
        rows: [
          [
            "Prodrome",
            "Early signs like food cravings, mood changes, or yawning up to 24 hours before the headache.",
          ],
          [
            "Aura",
            "Visual disturbances like flashing lights or feelings of muscle weakness just before the pain starts.",
          ],
          [
            "Headache",
            "Throbbing pain, often on one side. Sensitivity to light, noise, and odors may increase.",
          ],
          [
            "Postdrome",
            "Exhaustion, weakness, or confusion after the headache ends, which can last up to a day.",
          ],
        ],
      },
      {
        type: "h2",
        text: "Migraine triggers",
      },
      {
        type: "p",
        text: "Triggers vary significantly from person to person. Common factors include stress, anxiety, hormonal changes, bright lights, loud noises, and strong smells. Sleep irregularities, weather changes, and physical overexertion can also play a role. Dietary items such as alcohol, aged cheeses, or skipped meals are frequent culprits.",
      },
      {
        type: "h2",
        text: "The first migraine visit: history, patterns and triggers",
      },
      {
        type: "p",
        text: "Your first visit focuses on a detailed history of your migraine patterns. We ask about the timing of attacks, associated symptoms, and potential environmental or dietary links. Some people have migraines at predictable times, such as before menstruation or on weekends following a stressful week of work.",
      },
      {
        type: "ul",
        items: [
          "Detailed history of your migraine patterns and triggers",
          "Gentle, low-force adjustments when appropriate",
          "Coordination with your primary or neurology provider",
          "Habit and hydration coaching to reduce frequency",
        ],
      },
      {
        type: "h2",
        text: "Chiropractic care alongside your medical team",
      },
      {
        type: "p",
        text: "We approach migraine care as part of a broader health plan. If neck tension or cervical spine irritation contributes to your headaches, we address these mechanical factors with gentle adjustments.",
      },
      {
        type: "h2",
        text: "What you can do between migraine attacks",
      },
      {
        type: "p",
        text: "Keeping a log of your triggers helps identify what to avoid. Establishing regular sleep schedules and eating consistent meals can help. Habit and hydration coaching is part of our care to reduce frequency.",
      },
      {
        type: "h2",
        text: "Coordinating migraine care",
      },
      {
        type: "p",
        text: "We coordinate with your primary or neurology provider, including for post-traumatic migraine after concussion or whiplash. We refer for imaging or labs when the exam says we should not guess.",
      },
      {
        type: "p",
        text: "Patients from Albuquerque, Corrales, and Bernalillo are a short drive away. We focus on finding the cause of the problem rather than just chasing symptoms. If you have questions about your specific case, please call (505) 891-2280.",
      },
    ],
    faqs: [
      {
        q: "Does chiropractic care treat migraines?",
        a: "Many patients find real relief when the mechanical piece, such as neck tension, is addressed. We work alongside your medical team to manage these physical stressors.",
      },
      {
        q: "What if my migraine is caused by a medical condition?",
        a: "If your exam suggests a medical driver, we coordinate with your physician and refer for further testing or imaging. We do not guess at causes that require lab results or specialist diagnosis.",
      },
      {
        q: "Can I get help if my migraines started after an accident?",
        a: "Yes, we assess post-traumatic migraine patterns related to whiplash or concussion. We coordinate with your primary care provider for overall health management.",
      },
      {
        q: "How do I know if neck tension is a trigger?",
        a: "We review your history of headache timing and physical activity. We start with a detailed history of your migraine patterns and triggers, and use gentle, low-force adjustments when appropriate.",
      },
    ],
  },
  "neck-pain": {
    blocks: [
      {
        type: "p",
        text: "Tech neck, whiplash, and everyday tension all show up in the same place. We restore normal motion with careful adjustments and release the muscles that keep pulling you back into pain.",
      },
      {
        type: "h2",
        text: "Where neck pain comes from",
      },
      {
        type: "p",
        text: "Pain in the neck can originate from any part of the structure, including muscles, bones, joints, tendons, ligaments, or nerves. Because these components are interconnected, discomfort in the neck may also stem from or travel into the shoulder, jaw, head, or upper arms. We look for the cause of a problem rather than chasing symptoms.",
      },
      {
        type: "h2",
        text: "Everyday and injury-related neck pain",
      },
      {
        type: "p",
        text: "Muscle strain and tension are frequent causes of neck discomfort. Overuse is a common trigger, such as sitting at a computer for long periods, which contributes to tech neck. You can also strain neck muscles by sleeping in an awkward position or overdoing it during exercise. Falls or accidents, including car collisions, are another common cause. Whiplash is a soft tissue injury to the neck, often called a neck sprain or strain.",
      },
      {
        type: "ul",
        items: [
          "Stiff neck from sleeping wrong or long screens",
          "Whiplash after a car or sports collision",
          "Neck pain with headaches or jaw tension",
          "Nerve pain radiating into the shoulder or arm",
        ],
      },
      {
        type: "h2",
        text: "Testing neck movement and nerves",
      },
      {
        type: "p",
        text: "We begin with range-of-motion and neurological testing. This helps us understand how the neck is moving and whether nerve signals are involved.",
      },
      {
        type: "h2",
        text: "Neck care: adjustments, muscle release and guidance",
      },
      {
        type: "p",
        text: "Your care plan includes gentle cervical adjustments matched to your comfort. We also provide muscle release for the shoulders and upper back to reduce tension that restricts movement. Guidance on ergonomics and pillows is provided to help support your daily habits.",
      },
      {
        type: "h2",
        text: "Desk, screen and pillow habits for the neck",
      },
      {
        type: "p",
        text: "Muscle strain or tension often comes from overuse, such as sitting at a computer for too long, or from sleeping in an awkward position.",
      },
      {
        type: "h2",
        text: "When neck pain needs medical attention",
      },
      {
        type: "p",
        text: "If the examination suggests a medical driver, we coordinate with your physician. We refer for imaging or labs when the exam indicates we should not guess.",
      },
      {
        type: "h2",
        text: "Your neck care plan",
      },
      {
        type: "p",
        text: "Treatment depends on the cause, but may include applying ice, taking pain relievers, getting physical therapy, or wearing a cervical collar. You rarely need surgery. To book, call (505) 891-2280.",
      },
    ],
    faqs: [
      {
        q: "What is tech neck?",
        a: "Tech neck refers to strain caused by looking down at screens for long periods. The usual problem is overuse, such as sitting at a computer for too long.",
      },
      {
        q: "How does whiplash affect the neck?",
        a: "Whiplash is a soft tissue injury, also called a sprain or strain. It often occurs after car accidents or sports collisions.",
      },
      {
        q: "Can neck pain cause headaches?",
        a: "Yes, neck pain can be linked to headaches or jaw tension.",
      },
      {
        q: "Do you treat nerve pain in the neck?",
        a: "We evaluate nerve signals during our neurological testing. Neck pain can include nerve pain radiating into the shoulder or arm.",
      },
    ],
  },
  "radiating-leg-feet-pain": {
    blocks: [
      {
        type: "p",
        text: "Pain that shoots from the low back into the buttock, leg, or foot (the classic sciatica pattern) is almost always a nerve compression issue. At Synergy Spine and Nerve Center, we identify the source of the irritation and use conservative care to relieve pressure and rebuild strength.",
      },
      {
        type: "p",
        text: "Symptoms can include sharp leg or foot pain, numbness or tingling in the leg, glute pain associated with piriformis syndrome, and disc herniation with radicular symptoms. Pain can worsen with sitting or driving.",
      },
      {
        type: "h2",
        text: "What radiating leg and foot pain is",
      },
      {
        type: "p",
        text: "Radiating leg and foot pain describes sensations that travel from the lumbar spine down into the lower extremities. You may notice sharp pain, weakness, numbness, or tingling. These symptoms can begin in the lower back and extend down the leg to the calf, foot, or even the toes. In many instances, this sensation is present on only one side of your body.",
      },
      {
        type: "h2",
        text: "The sciatic nerve and where symptoms travel",
      },
      {
        type: "p",
        text: "Radiating leg and foot pain is a symptom of an issue with the sciatic nerve. This is the largest nerve in the human body, responsible for controlling muscles in the back of your knee and lower leg. It also provides sensation to the back of your thigh, part of your lower leg, and the sole of your foot. When this nerve experiences irritation or compression, it produces the symptoms you feel in your leg and foot.",
      },
      {
        type: "h2",
        text: "Causes of sciatica",
      },
      {
        type: "p",
        text: "The exact reason for sciatic nerve irritation can vary. In many cases no cause can be found. Treatment depends on the underlying source of the problem.",
      },
      {
        type: "h2",
        text: "The neurological and orthopedic exam",
      },
      {
        type: "p",
        text: "Our first step is a detailed neurological and orthopedic exam. We identify the source and use conservative care to relieve pressure and rebuild strength.",
      },
      {
        type: "h2",
        text: "Conservative care: adjustments, decompression-style work and mobility drills",
      },
      {
        type: "p",
        text: "We relieve pressure and rebuild strength using conservative methods. Care includes adjustments, decompression-style work, and mobility drills. If you are a candidate, non-surgical spinal decompression is an option.",
      },
      {
        type: "h2",
        text: "Reducing flare-ups at home",
      },
      {
        type: "p",
        text: "Because radiating leg pain often worsens with sitting or driving, we provide home care to reduce flare-ups.",
      },
      {
        type: "h2",
        text: "When imaging or a referral is needed",
      },
      {
        type: "p",
        text: "We coordinate care carefully. We refer for imaging when clinically indicated. If there is a medical driver involved, such as diabetes, B12 or thyroid, we co-manage your care with your physician. You can [book](/booking/) an appointment at our Rio Rancho office, or call (505) 891-2280.",
      },
    ],
    faqs: [
      {
        q: "Can chiropractic care help numbness in my foot?",
        a: "If the numbness is caused by nerve compression from a structural issue like disc herniation, we identify the source and use conservative care to relieve pressure. If the numbness stems from a medical driver, we coordinate with your physician.",
      },
      {
        q: "Does sciatica always happen on both sides of the body?",
        a: "No. Sciatic nerve symptoms usually occur on only one side of your body, extending from the lower back down to the calf, foot, or toes.",
      },
      {
        q: "Why does my leg pain get worse when I drive?",
        a: "Pain that worsens with sitting or driving is one of the patterns we see. The exam looks for the source, and home care helps reduce flare-ups.",
      },
      {
        q: "Do you always order spinal x-rays for leg pain?",
        a: "No. We refer for imaging when it is clinically indicated.",
      },
    ],
  },
  "shoulder-pain": {
    blocks: [
      {
        type: "p",
        text: "Shoulder pain often looks like a shoulder problem but starts in the neck, upper back, or shoulder blade. We assess the whole chain and treat what is actually driving the pain.",
      },
      {
        type: "h2",
        text: "Why shoulder pain is not always a shoulder problem",
      },
      {
        type: "p",
        text: "The shoulder does not work in isolation. It connects to the neck, upper back, and shoulder blade.",
      },
      {
        type: "p",
        text: "We look for the source of the discomfort rather than treating only the sore spot.",
      },
      {
        type: "h2",
        text: "The shoulder joint and why it is easy to injure",
      },
      {
        type: "p",
        text: "The shoulder joint is composed of three bones: the clavicle (collarbone), the scapula (shoulder blade), and the humerus (upper arm bone). The ball of the upper arm is larger than the socket that holds it, which means the joint is inherently unstable.",
      },
      {
        type: "p",
        text: "To keep this joint in a normal position, your body uses muscles, tendons, and ligaments to anchor it. Because the shoulder can be unstable, it can be easily injured.",
      },
      {
        type: "h2",
        text: "Shoulder problems patients come in with",
      },
      {
        type: "p",
        text: "Common shoulder problems include sprains and strains, dislocations, separations, tendinitis, bursitis, torn rotator cuffs, frozen shoulder, fractures, and arthritis.",
      },
      {
        type: "h2",
        text: "Movement and strength testing of the shoulder",
      },
      {
        type: "p",
        text: "We start with movement and strength testing of the shoulder.",
      },
      {
        type: "p",
        text: "Health care providers diagnose shoulder problems using your medical history, a physical exam, and imaging tests. We refer for imaging or labs when the exam says we should not guess.",
      },
      {
        type: "h2",
        text: "Shoulder care: adjustments, soft-tissue release and mobility work",
      },
      {
        type: "p",
        text: "Our treatment plan begins with adjustments to the neck, upper back, and shoulder joint.",
      },
      {
        type: "p",
        text: "Following adjustments, we provide soft-tissue release and progressive mobility work. [Medical massage](/services/massage/medical-massage/) is available for post-injury recovery and nerve pain aggravated by tight muscles.",
      },
      {
        type: "h2",
        text: "RICE and a home routine for the shoulder",
      },
      {
        type: "p",
        text: "Often, the first treatment for shoulder problems is RICE: Rest, Ice, Compression, and Elevation. Other treatments include exercise and medicines to reduce pain and swelling.",
      },
      {
        type: "p",
        text: "We also give you a home routine so gains stick.",
      },
      {
        type: "h2",
        text: "Booking a shoulder visit",
      },
      {
        type: "p",
        text: "Patients from Albuquerque, Corrales, and Bernalillo are a short drive from our Rio Rancho office. To book, call (505) 891-2280.",
      },
    ],
    faqs: [
      {
        q: "Can shoulder pain come from my neck?",
        a: "Yes. The shoulder is connected to the cervical spine. Shoulder pain often looks like a shoulder problem but starts in the neck, upper back, or shoulder blade.",
      },
      {
        q: "What does RICE stand for in shoulder care?",
        a: "RICE stands for Rest, Ice, Compression, and Elevation. It is often the first treatment for shoulder problems.",
      },
      {
        q: "Do you treat rotator cuff injuries directly?",
        a: "We address the mechanical factors contributing to rotator cuff strain or impingement. We assess the whole chain and treat what is actually driving the pain.",
      },
      {
        q: "Is imaging always required for shoulder pain?",
        a: "No. We start with a physical exam and movement testing. However, if the exam suggests a medical driver or complex injury, we refer for imaging or labs rather than guessing at the diagnosis.",
      },
    ],
  },
};
