export const questions_dns_topic1 = [
    {
        id: 'dns-t1-q01',
        questionText: 'What is the main purpose of data and network security?',
        options: ['To protect information, communication, systems, and services from harm', 'To make every system accessible to every user', 'To prevent organisations from collecting any data', 'To replace all human decisions with automated ones'],
        correctAnswerIndex: 0,
        explanation: 'Security protects data, communications, systems, and services from unauthorised access, changes, disclosure, and disruption.'
    },
    {
        id: 'dns-t1-q02',
        questionText: 'Which sequence correctly represents the data life cycle in the notes?',
        options: ['Create → Store → Use → Share → Dispose', 'Store → Create → Dispose → Use → Share', 'Create → Share → Dispose → Store → Use', 'Use → Create → Store → Dispose → Share'],
        correctAnswerIndex: 0,
        explanation: 'Data moves through creation, storage, use, sharing, and safe disposal.'
    },
    {
        id: 'dns-t1-q03',
        questionText: 'What does “data at rest” mean?',
        options: ['Data that is stored rather than moving between systems', 'Data currently being sent over a network', 'Data that has been securely deleted', 'Data that is being entered by a user'],
        correctAnswerIndex: 0,
        explanation: 'Data at rest is stored data. Data in transit is data moving between systems.'
    },
    {
        id: 'dns-t1-q04',
        questionText: 'Which security area focuses on protecting network communication and infrastructure?',
        options: ['Network security', 'Information security', 'Privacy management', 'Data disposal'],
        correctAnswerIndex: 0,
        explanation: 'Network security protects communication and network infrastructure.'
    },
    {
        id: 'dns-t1-q05',
        questionText: 'Which statement best distinguishes information security from cybersecurity?',
        options: ['Information security can protect information in any form; cybersecurity focuses more broadly on digital systems and activities', 'Information security protects only networks; cybersecurity protects only paper records', 'They mean exactly the same thing in every context', 'Cybersecurity applies only to personal privacy'],
        correctAnswerIndex: 0,
        explanation: 'Information security includes information in forms such as paper documents, while cybersecurity covers digital systems, services, and activities more broadly.'
    },
    {
        id: 'dns-t1-q06',
        questionText: 'What is the main focus of privacy?',
        options: ['Appropriate collection, use, sharing, and control of personal information', 'Preventing all system changes', 'Keeping network devices physically separated', 'Making every stored record public'],
        correctAnswerIndex: 0,
        explanation: 'Privacy concerns how personal information is collected, used, shared, and controlled.'
    },
    {
        id: 'dns-t1-q07',
        questionText: 'A student record is disclosed to a person who is not authorised to see it. Which CIA objective is directly affected?',
        options: ['Confidentiality', 'Integrity', 'Availability', 'Accountability'],
        correctAnswerIndex: 0,
        explanation: 'Confidentiality means that only authorised people can view information.'
    },
    {
        id: 'dns-t1-q08',
        questionText: 'An unauthorised user changes examination marks. Which CIA objective is most directly compromised?',
        options: ['Integrity', 'Availability', 'Confidentiality', 'Privacy'],
        correctAnswerIndex: 0,
        explanation: 'Integrity concerns the accuracy of information and whether changes are authorised.'
    },
    {
        id: 'dns-t1-q09',
        questionText: 'A registration portal cannot be used during the registration period. Which CIA objective is primarily affected?',
        options: ['Availability', 'Confidentiality', 'Integrity', 'Non-repudiation'],
        correctAnswerIndex: 0,
        explanation: 'Availability means that information and services can be used when needed.'
    },
    {
        id: 'dns-t1-q10',
        questionText: 'A stolen account is used to view records, alter marks, and disable a portal. Which statement is correct?',
        options: ['The incident can affect confidentiality, integrity, and availability', 'Only confidentiality can be affected by one incident', 'The incident affects privacy but none of the CIA objectives', 'Availability is affected only if data is permanently deleted'],
        correctAnswerIndex: 0,
        explanation: 'One incident can expose information, change it without authorisation, and disrupt the service.'
    },
    {
        id: 'dns-t1-q11',
        questionText: 'Which control most directly adds another proof of identity at sign-in?',
        options: ['Multi-factor authentication (MFA)', 'Network segmentation', 'A backup schedule', 'Capacity planning'],
        correctAnswerIndex: 0,
        explanation: 'MFA requires two or more different types of proof of identity.'
    },
    {
        id: 'dns-t1-q12',
        questionText: 'Which statement correctly distinguishes authentication from authorisation?',
        options: ['Authentication verifies identity; authorisation determines permitted actions', 'Authentication assigns permissions; authorisation proves identity', 'Both terms mean encrypting a password', 'Authorisation happens before a person claims an identity'],
        correctAnswerIndex: 0,
        explanation: 'Authentication asks “Who are you?” Authorisation asks “What are you allowed to do?”'
    },
    {
        id: 'dns-t1-q13',
        questionText: 'A system records which staff member changed a student record. Which security property does this support?',
        options: ['Accountability', 'Confidentiality', 'Availability', 'Secure disposal'],
        correctAnswerIndex: 0,
        explanation: 'Accountability means being able to trace actions to the responsible person or entity.'
    },
    {
        id: 'dns-t1-q14',
        questionText: 'What is the purpose of non-repudiation?',
        options: ['To provide evidence that can help challenge a false denial of an action', 'To guarantee that a service never fails', 'To hide every action from system administrators', 'To grant the same permissions to all users'],
        correctAnswerIndex: 0,
        explanation: 'Non-repudiation provides evidence that can help challenge a false denial that an action occurred.'
    },
    {
        id: 'dns-t1-q15',
        questionText: 'In security vocabulary, what is an asset?',
        options: ['Something valuable that needs protection', 'A weakness in a system', 'A technique used to exploit a weakness', 'An actual security incident'],
        correctAnswerIndex: 0,
        explanation: 'An asset is something valuable, such as data, a service, or a device, that needs protection.'
    },
    {
        id: 'dns-t1-q16',
        questionText: 'A database has no MFA, an attacker misuses a stolen password, and records are exposed. Which mapping is correct?',
        options: ['No MFA is a vulnerability; password misuse is an attack; exposed records are an impact', 'No MFA is an incident; the attacker is an asset; exposed records are a control', 'The stolen password is a control; no MFA is an impact; the database is a threat', 'The attack is a vulnerability; the exposed records are an exploit'],
        correctAnswerIndex: 0,
        explanation: 'A vulnerability is a weakness, an attack deliberately uses a weakness, and exposure of records is an impact of the incident.'
    },
    {
        id: 'dns-t1-q17',
        questionText: 'Which option is an example of a non-malicious source of security harm?',
        options: ['An equipment failure or accidental human error', 'A cybercriminal conducting extortion', 'An attacker deliberately stealing credentials', 'A bot intentionally exploiting a known vulnerability'],
        correctAnswerIndex: 0,
        explanation: 'Failures, mistakes, and disasters can cause harm even when nobody intends to attack the system.'
    },
    {
        id: 'dns-t1-q18',
        questionText: 'When assessing a threat actor, what do motivation, capability, and opportunity describe?',
        options: ['Why they may act, what they can do, and what weakness gives them a chance', 'The asset value, the risk score, and the recovery time', 'The three stages of malware recovery', 'The three parts of the CIA triad'],
        correctAnswerIndex: 0,
        explanation: 'Motivation is why an actor may target a system; capability is their skills or access; opportunity is an exposed weakness.'
    },
    {
        id: 'dns-t1-q19',
        questionText: 'Which is an identity-related vulnerability?',
        options: ['Excessive user permissions', 'A natural disaster', 'A network monitoring alert', 'A documented recovery plan'],
        correctAnswerIndex: 0,
        explanation: 'Weak passwords, excessive permissions, and missing MFA are identity-related vulnerabilities.'
    },
    {
        id: 'dns-t1-q20',
        questionText: 'What does “unpatched software” mean?',
        options: ['Software has not received an available update that fixes a weakness', 'Software has been removed from every computer', 'Software is protected by a tested backup', 'Software has no user interface'],
        correctAnswerIndex: 0,
        explanation: 'An available update that fixes a weakness has not yet been applied.'
    },
    {
        id: 'dns-t1-q21',
        questionText: 'What is the attack surface of a system?',
        options: ['The places where the system is exposed and could potentially be attacked', 'The physical size of the server room', 'The list of authorised staff members only', 'The amount of data stored in a backup'],
        correctAnswerIndex: 0,
        explanation: 'The attack surface includes exposed people, endpoints, network paths, applications, and data stores.'
    },
    {
        id: 'dns-t1-q22',
        questionText: 'Which example is a passive attack?',
        options: ['Observing network traffic without changing it', 'Changing a database record', 'Flooding a web server with requests', 'Impersonating a trusted service'],
        correctAnswerIndex: 0,
        explanation: 'Passive attacks observe information without changing the system. Active attacks interfere or make changes.'
    },
    {
        id: 'dns-t1-q23',
        questionText: 'What is social engineering?',
        options: ['Manipulating people into taking an action or sharing information', 'Dividing a network into smaller sections', 'Encrypting a database backup', 'Measuring the capacity of a server'],
        correctAnswerIndex: 0,
        explanation: 'Social engineering targets people by manipulating them into actions or disclosures.'
    },
    {
        id: 'dns-t1-q24',
        questionText: 'An attacker invents a story to gain a staff member’s trust and request account details. What is this technique called?',
        options: ['Pretexting', 'Rate limiting', 'Hardening', 'Rollback'],
        correctAnswerIndex: 0,
        explanation: 'Pretexting uses a made-up story or reason to gain someone’s trust.'
    },
    {
        id: 'dns-t1-q25',
        questionText: 'Which sequence best describes a phishing compromise?',
        options: ['Fake message → victim follows link → credentials are captured → attacker signs in → data may be exposed', 'Patch server → issue certificate → rotate key → delete message → restore account', 'Encrypt data → create backup → authenticate sender → update DNS → block user', 'Scan network → approve login → archive email → install update → remove MFA'],
        correctAnswerIndex: 0,
        explanation: 'Phishing can lure a user to a fake login page, capture credentials, and enable unauthorised access.'
    },
    {
        id: 'dns-t1-q26',
        questionText: 'How does a brute-force password attack work?',
        options: ['It tries many guesses against one account or secret', 'It tries one common password across every account only once', 'It reuses stolen username-password pairs from other services', 'It observes traffic without attempting access'],
        correctAnswerIndex: 0,
        explanation: 'Brute force repeatedly guesses a secret, often against a single account or target.'
    },
    {
        id: 'dns-t1-q27',
        questionText: 'What distinguishes password spraying from brute force?',
        options: ['A few common passwords are tried across many accounts', 'Many guesses are tried against one account only', 'Only previously stolen password pairs are reused', 'The attacker changes DNS responses'],
        correctAnswerIndex: 0,
        explanation: 'Password spraying spreads a small set of common password guesses across multiple accounts.'
    },
    {
        id: 'dns-t1-q28',
        questionText: 'What is credential stuffing?',
        options: ['Trying previously stolen username-and-password pairs on other services', 'Trying random passwords against one account', 'Sending many DNS queries to an authoritative server', 'Changing a user’s permissions after sign-in'],
        correctAnswerIndex: 0,
        explanation: 'Credential stuffing reuses stolen credential pairs, relying on people reusing passwords across services.'
    },
    {
        id: 'dns-t1-q29',
        questionText: 'How does rate limiting help defend sign-in services?',
        options: ['It restricts how many requests or attempts can be made in a period of time', 'It encrypts user data at rest', 'It permanently disables every account after one login', 'It automatically grants access after repeated failures'],
        correctAnswerIndex: 0,
        explanation: 'Rate limiting slows or restricts repeated requests, helping reduce automated guessing and abuse.'
    },
    {
        id: 'dns-t1-q30',
        questionText: 'Why is phishing-resistant MFA recommended?',
        options: ['It is harder to trick into approving a fake sign-in than less resistant methods', 'It removes the need to verify user identity', 'It prevents all hardware failures', 'It makes passwords public to trusted staff'],
        correctAnswerIndex: 0,
        explanation: 'Phishing-resistant MFA provides stronger protection against phishing attempts that try to steal or relay authentication.'
    },
    {
        id: 'dns-t1-q31',
        questionText: 'What is malware?',
        options: ['Malicious software that may steal, damage, spy on, or disrupt', 'Any software that has not been updated this week', 'A type of network segmentation', 'A backup stored offline'],
        correctAnswerIndex: 0,
        explanation: 'Malware is software intended to perform harmful actions such as theft, spying, encryption, or disruption.'
    },
    {
        id: 'dns-t1-q32',
        questionText: 'What is a common characteristic of ransomware?',
        options: ['It encrypts data or systems and demands payment', 'It only monitors network traffic without changing anything', 'It creates secure backups for recovery', 'It authenticates the identity of a website'],
        correctAnswerIndex: 0,
        explanation: 'Ransomware commonly encrypts data or systems and demands payment to restore access.'
    },
    {
        id: 'dns-t1-q33',
        questionText: 'Which action belongs to the recovery stage of a malware incident?',
        options: ['Contain the incident and plan restoration using isolated backups', 'Click a suspicious attachment to inspect it', 'Disable audit logs before the attack', 'Move the attacker to another system'],
        correctAnswerIndex: 0,
        explanation: 'Recovery includes containment and planned restoration, preferably using backups isolated from the compromised environment.'
    },
    {
        id: 'dns-t1-q34',
        questionText: 'What does lateral movement mean?',
        options: ['An attacker moves from one compromised system to another inside an environment', 'A user changes their password while logged in', 'A network route changes after planned maintenance', 'Data is copied from a laptop to a backup'],
        correctAnswerIndex: 0,
        explanation: 'Lateral movement is an attacker’s movement between systems within an environment.'
    },
    {
        id: 'dns-t1-q35',
        questionText: 'Which network attack involves unauthorised observation of traffic?',
        options: ['Eavesdropping', 'Tampering', 'Denial of service', 'Elevation of privilege'],
        correctAnswerIndex: 0,
        explanation: 'Eavesdropping is the unauthorised observation of network traffic.'
    },
    {
        id: 'dns-t1-q36',
        questionText: 'What does spoofing involve?',
        options: ['Pretending to be another address, identity, or service', 'Restoring a system to an earlier state', 'Reducing the number of network segments', 'Collecting audit logs for review'],
        correctAnswerIndex: 0,
        explanation: 'Spoofing means pretending to be another address, identity, or service.'
    },
    {
        id: 'dns-t1-q37',
        questionText: 'What happens in a man-in-the-middle attack?',
        options: ['An attacker intercepts or changes communication between endpoints', 'An attacker only guesses a password offline', 'A system makes an encrypted backup', 'A service rejects traffic above a configured limit'],
        correctAnswerIndex: 0,
        explanation: 'A man-in-the-middle attacker positions themselves between communicating endpoints to observe or modify traffic.'
    },
    {
        id: 'dns-t1-q38',
        questionText: 'What is the primary aim of a denial-of-service attack?',
        options: ['Make a service or resource unavailable to intended users', 'Prove the identity of a service', 'Improve the integrity of stored records', 'Remove all vulnerabilities from a network'],
        correctAnswerIndex: 0,
        explanation: 'DoS attacks overwhelm or disrupt resources so intended users cannot use them.'
    },
    {
        id: 'dns-t1-q39',
        questionText: 'What is the key difference between DoS and DDoS?',
        options: ['DDoS uses multiple distributed sources, while DoS may come from one or a limited source', 'DoS targets availability, while DDoS targets only confidentiality', 'DDoS is always accidental, while DoS is always deliberate', 'DoS uses encryption, while DDoS does not'],
        correctAnswerIndex: 0,
        explanation: 'Distributed denial of service uses multiple distributed sources to overwhelm the target.'
    },
    {
        id: 'dns-t1-q40',
        questionText: 'What can DNS spoofing or poisoning cause?',
        options: ['Name resolution to direct a user to the wrong destination', 'A local device to learn another device’s link-layer address correctly', 'An audit log to record an authorised action', 'A service to restore from an isolated backup'],
        correctAnswerIndex: 0,
        explanation: 'DNS spoofing or poisoning can corrupt name resolution and redirect users to an unintended destination.'
    },
    {
        id: 'dns-t1-q41',
        questionText: 'What is the potential effect of ARP spoofing?',
        options: ['Traffic on a local network may be redirected', 'A domain name is registered with a certificate authority', 'A remote database is safely disposed of', 'A server automatically gains more capacity'],
        correctAnswerIndex: 0,
        explanation: 'ARP spoofing can redirect traffic between devices on a local network.'
    },
    {
        id: 'dns-t1-q42',
        questionText: 'What can routing misconfiguration or hijacking do?',
        options: ['Redirect or disrupt network traffic', 'Guarantee confidentiality of all traffic', 'Authenticate every person on a network', 'Prevent every malware infection'],
        correctAnswerIndex: 0,
        explanation: 'Incorrect or hijacked routing can send traffic along unintended paths or disrupt it.'
    },
    {
        id: 'dns-t1-q43',
        questionText: 'What does network segmentation do?',
        options: ['Divides a network into smaller sections', 'Combines all network controls into a single password', 'Encrypts every file stored on disk', 'Removes the need for monitoring'],
        correctAnswerIndex: 0,
        explanation: 'Network segmentation divides a network into smaller sections and can limit exposure or movement between them.'
    },
    {
        id: 'dns-t1-q44',
        questionText: 'Which two factors are central to estimating security risk?',
        options: ['Likelihood and impact', 'Encryption and compression', 'Authentication and disposal', 'Motivation and reputation only'],
        correctAnswerIndex: 0,
        explanation: 'Risk assessment considers how likely an event is and how serious its consequences would be.'
    },
    {
        id: 'dns-t1-q45',
        questionText: 'A risk matrix combines which dimensions?',
        options: ['Likelihood and impact', 'Asset and control names', 'Password length and account age', 'Detection time and storage size'],
        correctAnswerIndex: 0,
        explanation: 'A risk matrix combines likelihood ratings with impact ratings to help prioritise risks.'
    },
    {
        id: 'dns-t1-q46',
        questionText: 'In the example 3 × 3 risk matrix, what rating is assigned to high likelihood and high impact?',
        options: ['Critical', 'Low', 'Moderate', 'No risk'],
        correctAnswerIndex: 0,
        explanation: 'In the example matrix, high likelihood combined with high impact is rated Critical.'
    },
    {
        id: 'dns-t1-q47',
        questionText: 'Which is an example of a qualitative risk rating?',
        options: ['Moderate', '2,048 bits', 'Port 443', 'Sixteen bytes'],
        correctAnswerIndex: 0,
        explanation: 'Qualitative risk assessments use descriptions such as low, moderate, or high.'
    },
    {
        id: 'dns-t1-q48',
        questionText: 'What does a 5 × 5 risk assessment commonly rate?',
        options: ['Likelihood and impact on scales with five levels each', 'Five assets and five users only', 'Five controls and five attackers', 'Five network layers and five data formats'],
        correctAnswerIndex: 0,
        explanation: 'The notes describe a 5 × 5 approach with likelihood from rare to almost certain and impact rated from 1 to 5.'
    },
    {
        id: 'dns-t1-q49',
        questionText: 'An organisation applies MFA and network filtering to reduce risk. Which risk treatment is this?',
        options: ['Mitigate', 'Avoid', 'Accept', 'Dispose'],
        correctAnswerIndex: 0,
        explanation: 'Mitigation applies controls to reduce the likelihood or impact of a risk.'
    },
    {
        id: 'dns-t1-q50',
        questionText: 'An organisation stops using a service because its exposure is unacceptable. Which risk treatment is this?',
        options: ['Avoid', 'Mitigate', 'Transfer', 'Accept'],
        correctAnswerIndex: 0,
        explanation: 'Avoidance stops an activity whose risk is unacceptable.'
    },
    {
        id: 'dns-t1-q51',
        questionText: 'Which statement about transferring or sharing risk is correct?',
        options: ['Contracts or insurance may share some consequences, but accountability remains', 'Insurance removes all responsibility for security', 'Transferring risk means deleting all audit logs', 'Risk can only be transferred to a technical control'],
        correctAnswerIndex: 0,
        explanation: 'Insurance or contracts may share some consequences, but the organisation retains accountability.'
    },
    {
        id: 'dns-t1-q52',
        questionText: 'When is accepting a risk appropriate according to the notes?',
        options: ['When the remaining risk is documented and approved within tolerance', 'Whenever a vulnerability is discovered, without review', 'Only after an incident has caused damage', 'When no one is responsible for the system'],
        correctAnswerIndex: 0,
        explanation: 'Acceptance means documenting and approving remaining risk when it falls within the organisation’s tolerance.'
    },
    {
        id: 'dns-t1-q53',
        questionText: 'What is residual risk?',
        options: ['The risk that remains after controls are applied', 'The risk before an asset is identified', 'A risk that has been fully eliminated', 'The impact rating before treatment'],
        correctAnswerIndex: 0,
        explanation: 'Residual risk remains after risk controls have been applied.'
    },
    {
        id: 'dns-t1-q54',
        questionText: 'Which control category aims to reduce the chance of an incident occurring?',
        options: ['Preventive', 'Detective', 'Corrective / recovery', 'Reputational'],
        correctAnswerIndex: 0,
        explanation: 'Preventive controls reduce the chance that an incident will occur.'
    },
    {
        id: 'dns-t1-q55',
        questionText: 'Security logs and alerts are examples of which control category?',
        options: ['Detective', 'Preventive', 'Corrective only', 'Risk transfer'],
        correctAnswerIndex: 0,
        explanation: 'Detective controls help discover suspicious activity or incidents.'
    },
    {
        id: 'dns-t1-q56',
        questionText: 'Backups and incident response plans are most closely associated with which control category?',
        options: ['Corrective / recovery', 'Passive attack', 'Risk acceptance', 'Authentication'],
        correctAnswerIndex: 0,
        explanation: 'Corrective and recovery controls contain damage and help restore operations.'
    },
    {
        id: 'dns-t1-q57',
        questionText: 'What does system hardening mean?',
        options: ['Making a system more secure by reducing weaknesses', 'Increasing the number of enabled services', 'Making a system easier to access anonymously', 'Removing monitoring and alerting'],
        correctAnswerIndex: 0,
        explanation: 'Hardening reduces weaknesses, for example by disabling unnecessary features and applying secure settings.'
    },
    {
        id: 'dns-t1-q58',
        questionText: 'What does rollback mean?',
        options: ['Returning a system or data to an earlier state', 'Moving an attacker between network segments', 'Changing the owner of a certificate', 'Repeating a password guess'],
        correctAnswerIndex: 0,
        explanation: 'Rollback returns a system or data to an earlier state.'
    },
    {
        id: 'dns-t1-q59',
        questionText: 'What is defence in depth?',
        options: ['Using multiple layers of protection rather than relying on one control', 'Using one powerful control for every type of threat', 'Keeping all systems on one network segment', 'Applying controls only after data is lost'],
        correctAnswerIndex: 0,
        explanation: 'Multiple layers can reduce the chance or impact of an incident if one control fails.'
    },
    {
        id: 'dns-t1-q60',
        questionText: 'What does the principle of least privilege require?',
        options: ['Give each user or process only the permissions needed for its task', 'Give every user administrator access', 'Remove all authentication from internal systems', 'Allow permissions to accumulate permanently'],
        correctAnswerIndex: 0,
        explanation: 'Least privilege limits access to only what is needed for the task.'
    },
    {
        id: 'dns-t1-q61',
        questionText: 'What are secure defaults?',
        options: ['Starting with restrictive, secure settings', 'Starting with every feature enabled', 'Using the same password for all users', 'Allowing public access until an incident occurs'],
        correctAnswerIndex: 0,
        explanation: 'Secure defaults begin with restrictive settings that reduce exposure.'
    },
    {
        id: 'dns-t1-q62',
        questionText: 'How can a team reduce a system’s attack surface?',
        options: ['Disable unused features and unnecessary access paths', 'Publish more network services', 'Give more users elevated permissions', 'Stop applying software updates'],
        correctAnswerIndex: 0,
        explanation: 'Removing unused features and access paths reduces places where an attacker may find exposure.'
    },
    {
        id: 'dns-t1-q63',
        questionText: 'What is the purpose of separation of duties?',
        options: ['Avoid giving one person all powers for a critical process', 'Ensure that every staff member has identical access', 'Separate data from all backups', 'Prevent audit logs from recording an action'],
        correctAnswerIndex: 0,
        explanation: 'Separation of duties reduces the risk of one person having unchecked control over a critical process.'
    },
    {
        id: 'dns-t1-q64',
        questionText: 'Which control set best addresses an unpatched internet-facing service?',
        options: ['Patch management, system inventory, and vulnerability scanning', 'More user permissions and fewer logs', 'Password spraying and traffic analysis', 'Rollback alone with no patching or inventory'],
        correctAnswerIndex: 0,
        explanation: 'Patch management fixes known weaknesses; inventory and vulnerability scanning help identify affected services.'
    },
    {
        id: 'dns-t1-q65',
        questionText: 'Which control set best helps reduce credential theft and phishing risk?',
        options: ['Phishing-resistant MFA, responsible password practices, and monitoring', 'Disable MFA and remove sign-in rate limits', 'Use the same password across all services', 'Rely only on a public website disclaimer'],
        correctAnswerIndex: 0,
        explanation: 'These controls make credential misuse harder and help detect suspicious activity.'
    },
    {
        id: 'dns-t1-q66',
        questionText: 'What is threat modelling?',
        options: ['A structured way to identify what could go wrong and choose ways to reduce risk', 'A method for encrypting every network packet', 'A list of all users who completed training', 'A technique for measuring storage capacity'],
        correctAnswerIndex: 0,
        explanation: 'Threat modelling systematically examines a system for threats and weaknesses and helps prioritise mitigations.'
    },
    {
        id: 'dns-t1-q67',
        questionText: 'In the threat-modelling sequence, what should happen after Scope?',
        options: ['Map the system and its data connections', 'Accept every identified risk', 'Dispose of all system data', 'Deploy controls without identifying threats'],
        correctAnswerIndex: 0,
        explanation: 'The sequence is Scope → Map → Identify → Prioritise → Mitigate.'
    },
    {
        id: 'dns-t1-q68',
        questionText: 'During threat modelling, what does the Prioritise step do?',
        options: ['Decides which risks need attention first', 'Lists every possible control without comparing risks', 'Deletes the system map', 'Verifies a user’s identity'],
        correctAnswerIndex: 0,
        explanation: 'Prioritisation directs effort toward the risks that need attention first.'
    },
    {
        id: 'dns-t1-q69',
        questionText: 'In STRIDE, what does Spoofing describe?',
        options: ['Pretending to be another identity', 'Making an unauthorised change', 'Exposing protected information', 'Preventing a service from being used'],
        correctAnswerIndex: 0,
        explanation: 'Spoofing is impersonating another identity.'
    },
    {
        id: 'dns-t1-q70',
        questionText: 'Which STRIDE category concerns unauthorised modification of data?',
        options: ['Tampering', 'Repudiation', 'Information disclosure', 'Elevation of privilege'],
        correctAnswerIndex: 0,
        explanation: 'Tampering means making an unauthorised change.'
    },
    {
        id: 'dns-t1-q71',
        questionText: 'In STRIDE, what does Repudiation concern?',
        options: ['Denying an action when there is not enough evidence to show what happened', 'Pretending to be another identity', 'Obtaining unauthorised permissions', 'Making a service unavailable'],
        correctAnswerIndex: 0,
        explanation: 'Repudiation is the risk that an action can be denied because evidence is insufficient.'
    },
    {
        id: 'dns-t1-q72',
        questionText: 'Which STRIDE threat involves exposing protected information?',
        options: ['Information disclosure', 'Tampering', 'Spoofing', 'Denial of service'],
        correctAnswerIndex: 0,
        explanation: 'Information disclosure exposes information that should be protected.'
    },
    {
        id: 'dns-t1-q73',
        questionText: 'Which STRIDE category concerns preventing intended use of a service?',
        options: ['Denial of service', 'Repudiation', 'Spoofing', 'Tampering'],
        correctAnswerIndex: 0,
        explanation: 'Denial of service prevents intended availability or use.'
    },
    {
        id: 'dns-t1-q74',
        questionText: 'What does Elevation of Privilege mean in STRIDE?',
        options: ['Obtaining permissions that were not authorised', 'A user receives an approved role change', 'A service restores from backup', 'A certificate reaches its expiry date'],
        correctAnswerIndex: 0,
        explanation: 'Elevation of privilege is obtaining unauthorised permissions.'
    },
    {
        id: 'dns-t1-q75',
        questionText: 'Which pair correctly matches incident consequences beyond the CIA triad?',
        options: ['Operational: downtime; reputational: loss of trust', 'Operational: encryption key; reputational: audit log', 'Financial: network segment; legal: password hash', 'Operational: MFA; reputational: patch update'],
        correctAnswerIndex: 0,
        explanation: 'Incidents can cause operational downtime and reputational loss of trust, as well as financial and legal consequences.'
    },
    {
        id: 'dns-t1-q76',
        questionText: 'Which is a professional responsibility when testing security?',
        options: ['Test systems only with explicit authorisation', 'Test any public system if no data is downloaded', 'Publish credentials to prove a weakness exists', 'Ignore organisational reporting procedures'],
        correctAnswerIndex: 0,
        explanation: 'Security testing should only be performed with explicit authorisation.'
    },
    {
        id: 'dns-t1-q77',
        questionText: 'How should a suspected vulnerability normally be reported?',
        options: ['Through approved reporting channels', 'By posting credentials publicly', 'By exploiting it further without permission', 'By deleting all evidence and logs'],
        correctAnswerIndex: 0,
        explanation: 'Suspected vulnerabilities should be reported through approved channels and handled responsibly.'
    },
    {
        id: 'dns-t1-q78',
        questionText: 'Which statement best describes security responsibility?',
        options: ['It is technical, organisational, and human', 'It belongs only to network administrators', 'It is handled entirely by encryption', 'It begins only after a breach'],
        correctAnswerIndex: 0,
        explanation: 'Security depends on technical safeguards, organisational processes, and responsible human actions.'
    }
];
