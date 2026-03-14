import { Question, TestAssignment, QuestionCategory } from './types';

// ─── QUESTION BANK ─────────────────────────────────────────────────────────────

export const questions: Question[] = [
    // ═══════════════════════ CODING ═══════════════════════
    {
        id: 'code-1',
        title: 'Reverse a Linked List',
        description: 'Write a function that reverses a singly linked list. Explain your approach step-by-step, including time and space complexity analysis. Consider edge cases such as an empty list or a list with a single node.',
        category: 'Coding',
        type: 'algorithm',
        rubricMatrix: {
            logic: { weight: 0.35, description: 'Correctness of the reversal algorithm', maxScore: 35 },
            structure: { weight: 0.25, description: 'Code organization and readability', maxScore: 25 },
            accuracy: { weight: 0.25, description: 'Handling of edge cases', maxScore: 25 },
            creativity: { weight: 0.15, description: 'Optimization and alternative approaches', maxScore: 15 },
        },
        correctReference: 'Iterative: use three pointers (prev, current, next). Traverse the list, reversing each pointer. Time O(n), Space O(1). Recursive: reverse the rest of the list first, then adjust pointers. Time O(n), Space O(n) due to call stack.',
    },
    {
        id: 'code-2',
        title: 'Debug the Sorting Function',
        description: `The following function is supposed to implement bubble sort but contains bugs. Identify and fix all issues:\n\nfunction bubbleSort(arr) {\n  for (let i = 0; i < arr.length; i++) {\n    for (let j = 0; j < arr.length; j++) {\n      if (arr[j] > arr[j+1]) {\n        let temp = arr[j];\n        arr[j] = arr[j+1];\n        arr[j+1] = temp;\n      }\n    }\n  }\n  return arr;\n}\n\nExplain each bug you found and why your fix is correct.`,
        category: 'Coding',
        type: 'debugging',
        rubricMatrix: {
            accuracy: { weight: 0.40, description: 'Correct identification of all bugs', maxScore: 40 },
            logic: { weight: 0.30, description: 'Quality of explanation for each fix', maxScore: 30 },
            structure: { weight: 0.15, description: 'Clear and organized response', maxScore: 15 },
            creativity: { weight: 0.15, description: 'Suggesting optimizations beyond bug fixes', maxScore: 15 },
        },
        correctReference: 'Bug 1: Inner loop should be j < arr.length - i - 1 to avoid redundant comparisons and out-of-bounds access. Bug 2: The outer loop optimization - after each pass, the largest element is in its final position. Optional optimization: add a swapped flag to exit early if no swaps occur.',
    },
    {
        id: 'code-3',
        title: 'Design a Stack Using Queues',
        description: 'Describe how you would implement a stack (LIFO) data structure using only two queues. Provide pseudo-code for push, pop, top, and isEmpty operations. Analyze the time complexity of each operation.',
        category: 'Coding',
        type: 'data-structures',
        rubricMatrix: {
            logic: { weight: 0.35, description: 'Correct implementation logic', maxScore: 35 },
            accuracy: { weight: 0.25, description: 'Correct time complexity analysis', maxScore: 25 },
            structure: { weight: 0.20, description: 'Clean pseudo-code presentation', maxScore: 20 },
            creativity: { weight: 0.20, description: 'Considering trade-offs between approaches', maxScore: 20 },
        },
        correctReference: 'Approach 1 (costly push): Push O(n) - enqueue to q2, dequeue all from q1 to q2, swap. Pop O(1). Approach 2 (costly pop): Push O(1). Pop O(n) - dequeue all except last from q1 to q2, dequeue last, swap.',
    },
    {
        id: 'code-4',
        title: 'Write a Binary Search Function',
        description: 'Implement a binary search algorithm that finds the index of a target value in a sorted array. If the target is not found, return -1. Write your solution in pseudo-code or any programming language. Include handling for edge cases.',
        category: 'Coding',
        type: 'algorithm',
        rubricMatrix: {
            logic: { weight: 0.35, description: 'Correct binary search implementation', maxScore: 35 },
            accuracy: { weight: 0.30, description: 'Edge case handling (empty array, single element, not found)', maxScore: 30 },
            structure: { weight: 0.20, description: 'Code clarity and organization', maxScore: 20 },
            creativity: { weight: 0.15, description: 'Discussion of iterative vs recursive approaches', maxScore: 15 },
        },
        correctReference: 'Set low=0, high=len-1. While low<=high: mid = floor((low+high)/2). If arr[mid]==target return mid. If arr[mid]<target, low=mid+1. Else high=mid-1. Return -1. Time O(log n), Space O(1) iterative.',
    },

    // ═══════════════════════ LISTENING (IELTS Style) ═══════════════════════
    {
        id: 'listen-1',
        title: 'University Library Tour',
        description: 'Listen to the audio recording of a university library orientation tour. Answer the following questions:\n\n1. What are the library opening hours on weekdays?\n2. How many floors does the library have and what is on each floor?\n3. What is the procedure for borrowing reference books?\n4. Name two digital resources mentioned by the librarian.',
        category: 'Listening',
        type: 'ielts-section1',
        mediaUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
        rubricMatrix: {
            accuracy: { weight: 0.50, description: 'Correct identification of key details', maxScore: 50 },
            comprehension: { weight: 0.30, description: 'Understanding of overall context', maxScore: 30 },
            structure: { weight: 0.20, description: 'Organized presentation of answers', maxScore: 20 },
        },
        correctReference: '1. Weekdays 8am-10pm. 2. Three floors: Ground - circulation desk & periodicals, First - reference section & study rooms, Second - computer lab & archives. 3. Fill out a request form, submit to desk, 3-hour loan period. 4. JSTOR and ProQuest databases.',
    },
    {
        id: 'listen-2',
        title: 'Travel Agency Booking',
        description: 'Listen to the conversation between a customer and a travel agent. Answer these questions:\n\n1. What destination does the customer want to travel to?\n2. What is the total cost of the package mentioned?\n3. What dates does the customer want to travel?\n4. What special requirements does the customer mention?',
        category: 'Listening',
        type: 'ielts-section1',
        mediaUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
        rubricMatrix: {
            accuracy: { weight: 0.50, description: 'Correct details from conversation', maxScore: 50 },
            comprehension: { weight: 0.30, description: 'Understanding dialogue context', maxScore: 30 },
            grammar: { weight: 0.20, description: 'Clear and grammatical responses', maxScore: 20 },
        },
        correctReference: '1. Bali, Indonesia. 2. $2,450 per person including flights and hotel. 3. March 15-25. 4. Vegetarian meals and a room with ocean view.',
    },
    {
        id: 'listen-3',
        title: 'Academic Lecture on Climate Change',
        description: 'Listen to the academic lecture excerpt on climate change impacts. Summarize:\n\n1. What are the three main consequences discussed by the lecturer?\n2. What statistics were cited regarding sea level rise?\n3. What solutions did the lecturer propose?\n4. What was the lecturer\'s main argument?',
        category: 'Listening',
        type: 'ielts-section4',
        mediaUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
        rubricMatrix: {
            accuracy: { weight: 0.40, description: 'Accurate capture of key points', maxScore: 40 },
            comprehension: { weight: 0.35, description: 'Understanding complex academic content', maxScore: 35 },
            structure: { weight: 0.25, description: 'Logical organization of summary', maxScore: 25 },
        },
        correctReference: '1. Rising temperatures, extreme weather events, biodiversity loss. 2. 3.2mm per year, projected 1m rise by 2100. 3. Carbon tax, renewable energy investment, reforestation programs. 4. Collective action is needed now; individual changes alone are insufficient.',
    },
    {
        id: 'listen-4',
        title: 'Museum Audio Guide',
        description: 'Listen to the museum audio guide about ancient Egyptian artifacts. Answer:\n\n1. Which dynasty is the featured artifact from?\n2. What material was used to create the artifact?\n3. Where was it discovered and by whom?\n4. What is the historical significance mentioned?',
        category: 'Listening',
        type: 'ielts-section3',
        mediaUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
        rubricMatrix: {
            accuracy: { weight: 0.45, description: 'Correct factual details', maxScore: 45 },
            comprehension: { weight: 0.35, description: 'Understanding historical context', maxScore: 35 },
            structure: { weight: 0.20, description: 'Well-structured answers', maxScore: 20 },
        },
        correctReference: '1. 18th Dynasty (New Kingdom). 2. Gold and lapis lazuli. 3. Valley of the Kings by Howard Carter in 1922. 4. It represents the funerary practices and beliefs about the afterlife in ancient Egypt.',
    },

    // ═══════════════════════ MATH ═══════════════════════
    {
        id: 'math-1',
        title: 'Quadratic Equation Problem',
        description: 'A rectangular garden has a perimeter of 56 meters. If the length is 4 meters more than twice the width, find the dimensions of the garden. Show all your work including setting up equations, solving them, and verifying your answer.',
        category: 'Math',
        type: 'algebra',
        rubricMatrix: {
            methodology: { weight: 0.30, description: 'Correct equation setup', maxScore: 30 },
            accuracy: { weight: 0.35, description: 'Correct final answer', maxScore: 35 },
            logic: { weight: 0.20, description: 'Step-by-step reasoning', maxScore: 20 },
            structure: { weight: 0.15, description: 'Clear presentation of work', maxScore: 15 },
        },
        correctReference: 'Let width = w. Length = 2w + 4. Perimeter: 2(w + 2w + 4) = 56, so 6w + 8 = 56, 6w = 48, w = 8m. Length = 2(8) + 4 = 20m. Verify: 2(8 + 20) = 56 ✓',
    },
    {
        id: 'math-2',
        title: 'Probability and Statistics',
        description: 'A bag contains 5 red balls, 3 blue balls, and 2 green balls. Two balls are drawn without replacement.\n\n(a) What is the probability of drawing two red balls?\n(b) What is the probability of drawing one red and one blue ball?\n(c) What is the expected number of red balls drawn?\n\nShow your work for each part.',
        category: 'Math',
        type: 'statistics',
        rubricMatrix: {
            accuracy: { weight: 0.40, description: 'Correct probability calculations', maxScore: 40 },
            methodology: { weight: 0.30, description: 'Proper use of probability formulas', maxScore: 30 },
            logic: { weight: 0.20, description: 'Clear reasoning for each step', maxScore: 20 },
            structure: { weight: 0.10, description: 'Organized presentation', maxScore: 10 },
        },
        correctReference: '(a) P(RR) = 5/10 × 4/9 = 20/90 = 2/9. (b) P(RB) = 5/10 × 3/9 + 3/10 × 5/9 = 30/90 = 1/3. (c) E(red) = 2 × 5/10 = 1.',
    },
    {
        id: 'math-3',
        title: 'Geometry: Circle Theorems',
        description: 'A circle has a radius of 10 cm. A chord AB is 16 cm long.\n\n(a) Find the distance from the center of the circle to the chord.\n(b) Find the area of the minor segment cut off by the chord.\n(c) Find the angle subtended by the chord at the center.\n\nShow all calculations and formulas used.',
        category: 'Math',
        type: 'geometry',
        rubricMatrix: {
            accuracy: { weight: 0.35, description: 'Correct numerical answers', maxScore: 35 },
            methodology: { weight: 0.35, description: 'Correct application of theorems', maxScore: 35 },
            logic: { weight: 0.15, description: 'Logical progression of solution', maxScore: 15 },
            structure: { weight: 0.15, description: 'Neat and organized work', maxScore: 15 },
        },
        correctReference: '(a) d = √(r² - (AB/2)²) = √(100 - 64) = √36 = 6 cm. (b) θ = 2 × arcsin(8/10) ≈ 106.26°. Sector area = πr²θ/360 ≈ 92.73 cm². Triangle area = ½ × 16 × 6 = 48 cm². Segment = 92.73 - 48 ≈ 44.73 cm². (c) θ ≈ 106.26°.',
    },
    {
        id: 'math-4',
        title: 'Word Problem: Rates and Work',
        description: 'Pipe A can fill a tank in 12 hours, Pipe B can fill it in 15 hours, and Pipe C can drain the tank in 20 hours. If all three pipes are opened simultaneously:\n\n(a) What fraction of the tank is filled per hour?\n(b) How long will it take to fill the tank completely?\n(c) If Pipe C is closed after 4 hours, how much longer will it take to fill the remaining?',
        category: 'Math',
        type: 'word-problem',
        rubricMatrix: {
            accuracy: { weight: 0.35, description: 'Correct final answers', maxScore: 35 },
            methodology: { weight: 0.30, description: 'Proper setup of rate equations', maxScore: 30 },
            logic: { weight: 0.20, description: 'Step-by-step reasoning', maxScore: 20 },
            structure: { weight: 0.15, description: 'Clear presentation', maxScore: 15 },
        },
        correctReference: '(a) Rate = 1/12 + 1/15 - 1/20 = 5/60 + 4/60 - 3/60 = 6/60 = 1/10. (b) 10 hours. (c) After 4 hours: 4/10 = 2/5 filled. Remaining: 3/5. Rate without C: 1/12 + 1/15 = 9/60 = 3/20. Time = (3/5)/(3/20) = 4 hours.',
    },

    // ═══════════════════════ READING ═══════════════════════
    {
        id: 'read-1',
        title: 'The Impact of Artificial Intelligence on Employment',
        description: `Read the following passage carefully and answer the questions below.

The rapid advancement of artificial intelligence (AI) has sparked a profound debate about the future of employment. While some experts predict that AI will create millions of new jobs, others warn of widespread displacement across multiple sectors. A 2023 report by the World Economic Forum estimated that AI could displace 85 million jobs by 2025 but simultaneously create 97 million new roles, resulting in a net gain of 12 million positions.

However, the distribution of these new jobs raises concerns about inequality. The emerging roles predominantly require advanced technical skills in data science, machine learning, and software engineering — fields where the current workforce faces significant skills gaps. Factory workers, administrative assistants, and customer service representatives face the highest risk of automation, and many of these workers lack the resources or opportunities for retraining.

Moreover, the geographic distribution of AI-related employment is highly concentrated. Silicon Valley, London, Beijing, and Bangalore account for over 60% of AI research positions globally. This concentration threatens to widen the economic divide between technology hubs and rural or developing regions.

Some governments have begun addressing these challenges through policy interventions. Finland launched a national AI education program offering free courses to all citizens. Singapore's SkillsFuture initiative provides subsidies for workers seeking to upskill in AI-related fields. Meanwhile, some economists have proposed a "robot tax" to fund retraining programs and social safety nets.

The key challenge lies not in whether AI will transform the labor market — it inevitably will — but in ensuring that the transition is equitable and that the benefits of AI-driven productivity gains are broadly shared across society.

Questions:
1. According to the WEF report, what is the net effect of AI on jobs?
2. Why does the author consider the creation of new jobs problematic?
3. What evidence does the passage provide about geographic inequality?
4. Compare the approaches of Finland and Singapore to addressing AI employment challenges.
5. What is the main argument of the final paragraph?`,
        category: 'Reading',
        type: 'comprehension',
        rubricMatrix: {
            comprehension: { weight: 0.35, description: 'Accurate understanding of main ideas', maxScore: 35 },
            accuracy: { weight: 0.30, description: 'Correct factual references from text', maxScore: 30 },
            logic: { weight: 0.20, description: 'Sound reasoning and inference', maxScore: 20 },
            structure: { weight: 0.15, description: 'Organized and complete responses', maxScore: 15 },
        },
        correctReference: '1. Net gain of 12 million jobs (97M created - 85M displaced). 2. New jobs require advanced technical skills most displaced workers lack, and retraining access is limited. 3. Over 60% of AI research positions concentrated in 4 cities. 4. Finland: free education for all citizens. Singapore: subsidies for upskilling. Both proactive but different scale. 5. The transition is inevitable; the focus should be on making it equitable.',
    },
    {
        id: 'read-2',
        title: 'Coral Reef Ecosystems Under Threat',
        description: `Read the following passage and answer the questions below.

Coral reefs, often called the "rainforests of the sea," support approximately 25% of all marine species despite covering less than 1% of the ocean floor. These remarkable ecosystems provide essential services including coastal protection, fisheries support, and tourism revenue estimated at $375 billion annually.

However, coral reefs face an unprecedented crisis. Rising ocean temperatures cause coral bleaching — a stress response where corals expel the symbiotic algae (zooxanthellae) that provide them with nutrients and color. The Great Barrier Reef has experienced five mass bleaching events since 1998, with the most severe occurring in 2016 and 2017, affecting over 90% of the reef.

Ocean acidification, caused by increased CO₂ absorption, presents another existential threat. As seawater becomes more acidic, corals struggle to build their calcium carbonate skeletons, leading to weaker, slower-growing reef structures. Studies project that at current emission rates, ocean acidity will increase by 150% by 2100.

Local stressors compound these global threats. Overfishing removes key species that control algae growth, leading to algae overgrowth that smothers corals. Agricultural runoff introduces excess nutrients and sediments that reduce water clarity and promote harmful algal blooms.

Conservation efforts have shown some promise. Marine Protected Areas (MPAs) have been established covering 26% of coral reef areas globally. Coral gardening — where fragments of resilient coral species are grown in nurseries and transplanted to degraded reefs — has achieved survival rates of 60-80% in Caribbean restoration projects.

Questions:
1. What percentage of marine species do coral reefs support?
2. Explain the process of coral bleaching in your own words.
3. How does ocean acidification specifically harm corals?
4. What is the relationship between overfishing and coral health?
5. Evaluate the effectiveness of the conservation efforts mentioned.`,
        category: 'Reading',
        type: 'comprehension',
        rubricMatrix: {
            comprehension: { weight: 0.35, description: 'Deep understanding of ecological concepts', maxScore: 35 },
            accuracy: { weight: 0.30, description: 'Correct use of facts from passage', maxScore: 30 },
            logic: { weight: 0.20, description: 'Critical analysis and inference', maxScore: 20 },
            grammar: { weight: 0.15, description: 'Clear academic writing', maxScore: 15 },
        },
        correctReference: '1. 25%. 2. When water temperatures rise, corals become stressed and expel symbiotic algae that provide food and color, leaving them white and vulnerable. 3. Higher acidity makes it harder for corals to build calcium carbonate skeletons. 4. Overfishing removes species that eat algae; without them, algae overgrows and smothers corals. 5. MPAs cover 26% of reefs; coral gardening achieves 60-80% survival — promising but not sufficient against global warming.',
    },
    {
        id: 'read-3',
        title: 'The Psychology of Decision Making',
        description: `Read the following passage and answer the questions below.

Behavioral economics has revealed that human decision-making is far less rational than traditional economic models assumed. Daniel Kahneman and Amos Tversky's groundbreaking prospect theory, published in 1979, demonstrated that people evaluate outcomes relative to a reference point and are more sensitive to losses than to equivalent gains — a phenomenon known as loss aversion.

Consider a simple experiment: subjects offered a gamble with a 50% chance of winning $1,000 and a 50% chance of losing $1,000 overwhelmingly reject the bet. Mathematically, the expected value is zero, making it a "fair" bet. Yet the psychological pain of losing $1,000 is roughly twice as powerful as the pleasure of gaining $1,000, causing most people to avoid the risk.

This insight has profound implications beyond gambling. Companies use loss aversion in marketing through "limited time offers" that create fear of missing out. Insurance companies leverage it by framing policies around potential losses rather than peace of mind. Even public health campaigns have found that messages framed as losses ("You will lose 10 years of life by smoking") are more effective than gain-framed messages ("You will gain 10 years by quitting").

Another cognitive bias affecting decisions is the anchoring effect. When people are asked to estimate an unknown quantity, they are heavily influenced by any number presented beforehand, even if it is obviously irrelevant. In one study, participants who first saw the number 65 estimated the percentage of African nations in the UN at 45%, while those who first saw 10 estimated 25%.

Questions:
1. What is loss aversion? Explain with the example from the passage.
2. How do companies exploit loss aversion in marketing?
3. What does the health campaign comparison reveal about message framing?
4. Explain the anchoring effect using the study described.
5. How does prospect theory challenge traditional economic models?`,
        category: 'Reading',
        type: 'comprehension',
        rubricMatrix: {
            comprehension: { weight: 0.35, description: 'Understanding of psychological concepts', maxScore: 35 },
            accuracy: { weight: 0.25, description: 'Correct reference to passage details', maxScore: 25 },
            logic: { weight: 0.25, description: 'Critical thinking and analysis', maxScore: 25 },
            structure: { weight: 0.15, description: 'Coherent and well-organized answers', maxScore: 15 },
        },
        correctReference: '1. Loss aversion: people feel losses more intensely than equal gains. Example: rejecting a fair 50/50 bet because losing $1000 feels twice as bad as winning. 2. "Limited time offers" create fear of missing out (potential loss). 3. Loss-framed messages are more effective than gain-framed ones. 4. Random numbers shown before estimation influenced final answers significantly — 65→45% vs 10→25%. 5. It shows humans are not perfectly rational utility maximizers as assumed.',
    },
    {
        id: 'read-4',
        title: 'Renewable Energy Transition',
        description: `Read the following passage and answer the questions below.

The global energy landscape is undergoing a dramatic transformation. In 2022, renewable energy sources accounted for 30% of global electricity generation, up from just 19% in 2010. Solar photovoltaic capacity alone has increased by a factor of 20 over this period, driven by a 90% reduction in panel costs.

China has emerged as the dominant player in this transition, manufacturing 80% of the world's solar panels and installing more renewable capacity in 2023 than the entire existing renewable capacity of any other single country. The country added 217 GW of solar capacity in one year — roughly equivalent to the total power generation capacity of Germany.

Yet significant challenges remain. The intermittency problem — the sun doesn't always shine, and the wind doesn't always blow — requires massive investment in energy storage. Current lithium-ion battery technology, while improving rapidly, remains expensive for grid-scale storage. Alternative solutions like pumped hydro storage, compressed air storage, and hydrogen fuel cells are being developed but are not yet commercially viable at scale.

The transition also raises questions about mineral supply chains. A single electric vehicle battery requires approximately 8 kg of lithium, 14 kg of cobalt, and 20 kg of nickel. With projected EV adoption rates, demand for these minerals could exceed known reserves within decades, prompting a race to develop recycling technologies and alternative battery chemistries.

Questions:
1. How has the share of renewables in global electricity changed from 2010 to 2022?
2. What makes China's role in solar energy particularly significant?
3. What is the "intermittency problem" and what solutions are mentioned?
4. Why does the mineral supply chain concern the author?
5. What can be inferred about the pace of the energy transition?`,
        category: 'Reading',
        type: 'comprehension',
        rubricMatrix: {
            comprehension: { weight: 0.30, description: 'Understanding of energy concepts', maxScore: 30 },
            accuracy: { weight: 0.30, description: 'Correct data references', maxScore: 30 },
            logic: { weight: 0.25, description: 'Inference and analytical reasoning', maxScore: 25 },
            structure: { weight: 0.15, description: 'Clear and organized responses', maxScore: 15 },
        },
        correctReference: '1. From 19% to 30%. 2. China manufactures 80% of solar panels and added 217 GW in one year (equal to Germany\'s total). 3. Renewables depend on weather; solutions: lithium-ion batteries, pumped hydro, compressed air, hydrogen fuel cells. 4. EV battery minerals may exceed known reserves within decades. 5. Progress is rapid but challenges in storage and supply chains may slow it.',
    },

    // ═══════════════════════ APTITUDE ═══════════════════════
    {
        id: 'apt-1',
        title: 'Logical Sequence Pattern',
        description: 'Find the next number in each sequence and explain the pattern:\n\n(a) 2, 6, 18, 54, ?\n(b) 1, 1, 2, 3, 5, 8, 13, ?\n(c) 3, 7, 15, 31, 63, ?\n(d) 100, 98, 94, 86, 70, ?\n\nFor each, clearly state the rule governing the sequence.',
        category: 'Aptitude',
        type: 'logical-reasoning',
        rubricMatrix: {
            accuracy: { weight: 0.40, description: 'Correct next numbers', maxScore: 40 },
            logic: { weight: 0.35, description: 'Correct identification of patterns', maxScore: 35 },
            structure: { weight: 0.15, description: 'Clear explanation', maxScore: 15 },
            creativity: { weight: 0.10, description: 'Additional observations', maxScore: 10 },
        },
        correctReference: '(a) 162 — each number × 3 (geometric sequence, ratio 3). (b) 21 — Fibonacci sequence (sum of previous two). (c) 127 — each number × 2 + 1, or 2^n - 1 series. (d) 38 — differences are 2, 4, 8, 16, 32 (doubling), so 70 - 32 = 38.',
    },
    {
        id: 'apt-2',
        title: 'Verbal Analogy Reasoning',
        description: 'Complete each analogy and explain the relationship:\n\n(a) Painter : Canvas :: Writer : ?\n(b) Fish : School :: Wolf : ?\n(c) Chapter : Book :: Scene : ?\n(d) Thermometer : Temperature :: Anemometer : ?\n(e) Astronomy : Stars :: Entomology : ?\n\nFor each, explain WHY the analogy holds.',
        category: 'Aptitude',
        type: 'verbal-ability',
        rubricMatrix: {
            accuracy: { weight: 0.35, description: 'Correct analogy completions', maxScore: 35 },
            logic: { weight: 0.35, description: 'Sound reasoning for relationships', maxScore: 35 },
            grammar: { weight: 0.15, description: 'Clear and grammatical explanations', maxScore: 15 },
            structure: { weight: 0.15, description: 'Well-organized response', maxScore: 15 },
        },
        correctReference: '(a) Manuscript/Page — artist works on their medium. (b) Pack — collective noun for the animal. (c) Play — structural subdivision of a larger work. (d) Wind speed — instrument measures the physical quantity. (e) Insects — the study of that subject.',
    },
    {
        id: 'apt-3',
        title: 'Data Interpretation',
        description: 'A company\'s quarterly revenue (in millions) for 2023:\n\nQ1: $45M, Q2: $52M, Q3: $48M, Q4: $65M\n\nAnswer the following:\n(a) What is the average quarterly revenue?\n(b) What is the percentage increase from Q1 to Q4?\n(c) Which quarter showed the highest growth rate from the previous quarter?\n(d) If the company targets 20% annual growth in 2024, what should be the total revenue target?\n(e) What trend can you identify, and what might explain the Q3 dip?',
        category: 'Aptitude',
        type: 'data-interpretation',
        rubricMatrix: {
            accuracy: { weight: 0.35, description: 'Correct calculations', maxScore: 35 },
            logic: { weight: 0.30, description: 'Sound analytical reasoning', maxScore: 30 },
            comprehension: { weight: 0.20, description: 'Understanding of business context', maxScore: 20 },
            structure: { weight: 0.15, description: 'Clear presentation', maxScore: 15 },
        },
        correctReference: '(a) (45+52+48+65)/4 = $52.5M. (b) (65-45)/45 × 100 = 44.4%. (c) Q4: (65-48)/48 = 35.4% growth. (d) Total 2023 = $210M, target = $252M. (e) Overall upward trend with Q3 dip possibly due to seasonal factors or market conditions.',
    },
    {
        id: 'apt-4',
        title: 'Syllogism and Deductive Reasoning',
        description: 'Evaluate each set of statements and conclusions. State whether each conclusion follows logically:\n\nSet 1:\n- All managers are leaders.\n- Some leaders are innovators.\nConclusion A: Some managers are innovators.\nConclusion B: Some innovators are leaders.\n\nSet 2:\n- No cats are dogs.\n- All dogs are animals.\nConclusion A: No cats are animals.\nConclusion B: Some animals are not cats.\n\nSet 3:\n- All roses are flowers.\n- All flowers are beautiful.\n- Some beautiful things are expensive.\nConclusion: Some roses are expensive.\n\nExplain your reasoning using Venn diagrams or logical rules.',
        category: 'Aptitude',
        type: 'logical-reasoning',
        rubricMatrix: {
            logic: { weight: 0.40, description: 'Correct logical analysis', maxScore: 40 },
            accuracy: { weight: 0.30, description: 'Correct conclusions', maxScore: 30 },
            structure: { weight: 0.15, description: 'Clear use of logical framework', maxScore: 15 },
            creativity: { weight: 0.15, description: 'Use of diagrams or formal logic notation', maxScore: 15 },
        },
        correctReference: 'Set 1: A does not follow (some leaders ≠ some managers), B follows. Set 2: A does not follow (cats could be animals through other means), B follows (dogs are animals and are not cats). Set 3: Does not follow — "some beautiful things are expensive" doesn\'t mean any roses are among them.',
    },

    // ═══════════════════════ SPEECH ═══════════════════════
    {
        id: 'speech-1',
        title: 'Persuasive Speech: Remote Work',
        description: 'Prepare and deliver a 2-minute persuasive speech on the following topic:\n\n"Companies should adopt permanent remote work policies for all employees whose jobs can be done remotely."\n\nYour speech should include:\n- A compelling opening\n- At least three supporting arguments with evidence\n- Acknowledgment and rebuttal of counterarguments\n- A strong closing statement\n\nYou will be evaluated on content, delivery, and persuasiveness.',
        category: 'Speech',
        type: 'persuasive',
        rubricMatrix: {
            logic: { weight: 0.30, description: 'Strength and clarity of arguments', maxScore: 30 },
            structure: { weight: 0.25, description: 'Speech organization (intro, body, conclusion)', maxScore: 25 },
            tone: { weight: 0.25, description: 'Persuasive tone and confidence', maxScore: 25 },
            grammar: { weight: 0.20, description: 'Language fluency and vocabulary', maxScore: 20 },
        },
        correctReference: 'Strong speech should: open with a hook/statistic, present 3+ arguments (productivity data, employee satisfaction, cost savings, environmental benefits), address counterarguments (collaboration challenges, company culture), and close with a call to action.',
    },
    {
        id: 'speech-2',
        title: 'Impromptu Topic: Technology',
        description: 'You have 30 seconds to prepare, then deliver a 1-minute response to this topic:\n\n"Is social media doing more harm than good to society?"\n\nSpeak clearly and organize your thoughts. Take a position and support it with examples.',
        category: 'Speech',
        type: 'impromptu',
        rubricMatrix: {
            logic: { weight: 0.30, description: 'Coherent argument with examples', maxScore: 30 },
            structure: { weight: 0.25, description: 'Organized despite time pressure', maxScore: 25 },
            tone: { weight: 0.25, description: 'Confident and articulate delivery', maxScore: 25 },
            creativity: { weight: 0.20, description: 'Original perspectives and examples', maxScore: 20 },
        },
        correctReference: 'Good impromptu speech should: take a clear position, provide 2-3 specific examples, show nuance (acknowledge both sides), maintain composure, and conclude decisively.',
    },
    {
        id: 'speech-3',
        title: 'Debate: Education Reform',
        description: 'Present a 2-minute opening argument for the following debate motion:\n\n"This house believes that standardized testing should be abolished in schools."\n\nYou are arguing IN FAVOR of the motion. Structure your argument clearly, use evidence, and anticipate opposing arguments.',
        category: 'Speech',
        type: 'debate',
        rubricMatrix: {
            logic: { weight: 0.35, description: 'Logical coherence of arguments', maxScore: 35 },
            structure: { weight: 0.25, description: 'Debate structure (definitions, arguments, rebuttals)', maxScore: 25 },
            tone: { weight: 0.20, description: 'Authoritative and engaging delivery', maxScore: 20 },
            accuracy: { weight: 0.20, description: 'Use of factual evidence', maxScore: 20 },
        },
        correctReference: 'Should define standardized testing, present arguments (creativity stifling, equity issues, teaching-to-test, mental health), cite studies/examples, preempt counterarguments (accountability, comparability), and conclude with alternative assessment methods.',
    },
    {
        id: 'speech-4',
        title: 'Presentation: Pitch Your Idea',
        description: 'Deliver a 2-minute elevator pitch for an innovative product or service that solves a real-world problem.\n\nYour pitch should include:\n- The problem you\'re solving\n- Your solution and how it works\n- Target market and potential impact\n- What makes your solution unique\n- A memorable closing\n\nBe creative, specific, and compelling.',
        category: 'Speech',
        type: 'presentation',
        rubricMatrix: {
            creativity: { weight: 0.30, description: 'Originality and innovation of idea', maxScore: 30 },
            structure: { weight: 0.25, description: 'Clear pitch structure', maxScore: 25 },
            logic: { weight: 0.25, description: 'Feasibility and market understanding', maxScore: 25 },
            tone: { weight: 0.20, description: 'Enthusiasm and persuasive delivery', maxScore: 20 },
        },
        correctReference: 'A strong pitch identifies a genuine problem, proposes a specific solution, demonstrates market understanding, highlights competitive advantage, and closes with impact/vision.',
    },
];

// ─── EMAIL-TO-TEST ASSIGNMENTS ──────────────────────────────────────────────────

export const testAssignments: TestAssignment[] = [
    {
        email: 'student@test.com',
        testName: 'General Assessment',
        testConfig: {
            categories: [
                { category: 'Math', count: 2 },
                { category: 'Coding', count: 1 },
                { category: 'Listening', count: 1 },
            ],
        },
        assignedAt: '2026-03-10T10:00:00Z',
    },
    {
        email: 'john@university.edu',
        testName: 'STEM Evaluation',
        testConfig: {
            categories: [
                { category: 'Coding', count: 2 },
                { category: 'Math', count: 2 },
                { category: 'Aptitude', count: 1 },
            ],
        },
        assignedAt: '2026-03-10T10:00:00Z',
    },
    {
        email: 'jane@university.edu',
        testName: 'Language & Communication',
        testConfig: {
            categories: [
                { category: 'Reading', count: 2 },
                { category: 'Listening', count: 1 },
                { category: 'Speech', count: 2 },
            ],
        },
        assignedAt: '2026-03-10T10:00:00Z',
    },
    {
        email: 'demo@evaluator.com',
        testName: 'Full Spectrum Demo',
        testConfig: {
            categories: [
                { category: 'Coding', count: 1 },
                { category: 'Listening', count: 1 },
                { category: 'Math', count: 1 },
                { category: 'Reading', count: 1 },
                { category: 'Aptitude', count: 1 },
                { category: 'Speech', count: 1 },
            ],
        },
        assignedAt: '2026-03-10T10:00:00Z',
    },
];

// ─── ADMIN USERS ────────────────────────────────────────────────────────────────

export const adminEmails = ['admin@test.com', 'admin@evaluator.com'];

// ─── HELPER FUNCTIONS ───────────────────────────────────────────────────────────

export function getQuestionsByCategory(category: QuestionCategory): Question[] {
    return questions.filter((q) => q.category === category);
}

export function getAssignmentByEmail(email: string): TestAssignment | undefined {
    return testAssignments.find((a) => a.email.toLowerCase() === email.toLowerCase());
}

export function getRandomQuestions(category: QuestionCategory, count: number): Question[] {
    const available = getQuestionsByCategory(category);
    const shuffled = [...available].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(count, shuffled.length));
}

export function getQuestionById(id: string): Question | undefined {
    return questions.find((q) => q.id === id);
}

export function buildTestQuestions(config: TestAssignment['testConfig']): Question[] {
    const selected: Question[] = [];
    for (const { category, count } of config.categories) {
        selected.push(...getRandomQuestions(category, count));
    }
    return selected;
}

export function isAdmin(email: string): boolean {
    return adminEmails.includes(email.toLowerCase());
}
