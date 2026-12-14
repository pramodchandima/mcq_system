export const questions_dns_topic1_written = [
    {
        id: 'dns-t1-written-q01', type: 'written_answer',
        questionText: 'A university collects student details, stores them in a database, uses them to manage enrolment, shares selected records with an authorised department, and eventually removes records that are no longer needed. Describe the main stages of this data life cycle and give one security concern that should be considered at each stage.',
        modelAnswer: 'The stages are create, store, use, share, and dispose. Creation should collect accurate data for a valid purpose. Storage should protect data from unauthorized access or loss. Use should be limited to authorized purposes and users. Sharing should send only appropriate data to verified recipients through protected channels. Disposal should securely remove data when retention is no longer required.',
        explanation: 'Security and privacy should be considered throughout the data life cycle, not only while data is stored.'
    },
    {
        id: 'dns-t1-written-q02', type: 'written_answer',
        questionText: 'Explain the difference between information security, cybersecurity, network security, and privacy. Give a short example of how each applies in a university.',
        modelAnswer: 'Information security protects information in any form, such as paper exam records and digital files. Cybersecurity protects digital systems, services, and activities, such as the student portal. Network security protects communications and network infrastructure, such as securing campus Wi-Fi. Privacy concerns how personal data is collected, used, shared, and controlled, such as limiting how student information is used.',
        explanation: 'These areas overlap, but each emphasizes a different scope or concern.'
    },
    {
        id: 'dns-t1-written-q03', type: 'written_answer',
        questionText: 'A staff member accidentally emails a confidential student file to the wrong person. Identify the security objective affected, explain why, and recommend immediate and long-term actions.',
        modelAnswer: 'Confidentiality is affected because an unauthorized recipient received private information. Immediately, the university should report and contain the disclosure, ask the recipient not to use or redistribute the file and to delete it where appropriate, and follow its incident and privacy procedures. Longer-term actions can include staff training, recipient verification, data minimization, and technical controls such as protected sharing links and data-loss prevention.',
        explanation: 'A security incident can result from accidental error as well as a deliberate attack.'
    },
    {
        id: 'dns-t1-written-q04', type: 'written_answer',
        questionText: 'An attacker uses a stolen staff account to view student records, alter examination marks, and disable access to the portal. For each action, identify the CIA objective affected and explain whether more than one objective can be affected in a single incident.',
        modelAnswer: 'Viewing records without authorization affects confidentiality. Altering marks affects integrity. Disabling portal access affects availability. A single incident can affect all three CIA objectives when information is disclosed, changed, and made unavailable.',
        explanation: 'Confidentiality, integrity, and availability describe distinct security goals that can be affected together.'
    },
    {
        id: 'dns-t1-written-q05', type: 'written_answer',
        questionText: 'A web application records the staff account responsible for every change to a student record. Explain which security property this supports, what evidence should be recorded, and why logging alone does not prevent unauthorized changes.',
        modelAnswer: 'This supports accountability by making actions traceable to an account or person. Logs should record relevant details such as the actor, action, affected record, and time, and should be protected from unauthorized alteration. Logging helps investigate and detect activity, but it does not itself block a user from making a change; authorization controls and other preventive safeguards are also needed.',
        explanation: 'Detective controls provide evidence of activity; preventive controls restrict or stop unauthorized actions.'
    },
    {
        id: 'dns-t1-written-q06', type: 'written_answer',
        questionText: 'A database has no MFA, an attacker misuses a stolen password, and student records are exposed. Identify the asset, vulnerability, attack, and impact in this scenario, then suggest controls that address different stages of the incident.',
        modelAnswer: 'The database and student records are assets. Missing MFA is a vulnerability. Misusing the stolen password to gain access is the attack. Exposure of student records is an impact. Controls can include phishing-resistant MFA and strong sign-in protections to reduce account compromise, least-privilege access to limit access, encryption to reduce disclosure risk, and monitoring plus incident response to detect and contain misuse.',
        explanation: 'An asset needs protection; a vulnerability is a weakness; an attack uses a weakness; an impact is the resulting harm.'
    },
    {
        id: 'dns-t1-written-q07', type: 'written_answer',
        questionText: 'A university server runs unpatched software. Explain the difference between a threat, a vulnerability, an attack, and a risk in this example. Include how likelihood and impact inform risk assessment.',
        modelAnswer: 'The unpatched software weakness is a vulnerability. A threat is a potential source of harm, such as an attacker able to exploit it. An attack is an attempt to use the weakness to gain unauthorized access. Risk considers the likelihood of that event and its impact; a common simple model multiplies likelihood by impact. The university can use the assessment to prioritize patching and other safeguards.',
        explanation: 'Risk assessment connects possible events to their likelihood and consequences so treatment can be prioritized.'
    },
    {
        id: 'dns-t1-written-q08', type: 'written_answer',
        questionText: 'A staff member receives an urgent email asking them to verify their university account and enters their password on a fake website. Describe the attack sequence, identify the social engineering element, and recommend preventive and detective controls.',
        modelAnswer: 'The attacker sends a convincing message, persuades the staff member to follow a link, captures the credentials on a fake sign-in page, and may use them to access university systems. The deception and urgency are social engineering. Prevention can include phishing-resistant MFA, email filtering, user reporting and awareness, and password protections. Detection can include unusual-login monitoring, alerts, and an incident response process to disable sessions and reset affected credentials.',
        explanation: 'Phishing manipulates a person into disclosing information or taking an action; layered controls can reduce both likelihood and impact.'
    },
    {
        id: 'dns-t1-written-q09', type: 'written_answer',
        questionText: 'A university introduces MFA, login anomaly monitoring, and verified backups. Classify each as a preventive, detective, or recovery control and explain why the university still needs all three.',
        modelAnswer: 'MFA is primarily preventive because it makes unauthorized sign-in harder. Login anomaly monitoring is detective because it identifies suspicious activity. Verified backups support recovery by helping restore data after loss or damage. All three are useful because prevention can fail, detection helps limit an incident, and recovery helps restore services and data.',
        explanation: 'Controls work in layers and support different stages of managing security incidents.'
    },
    {
        id: 'dns-t1-written-q10', type: 'written_answer',
        questionText: 'A university gives all authenticated staff permission to edit every examination record. Explain why authentication does not solve this problem and recommend an authorization approach based on least privilege.',
        modelAnswer: 'Authentication verifies who signed in; authorization determines what that identity is allowed to do. The current permissions are excessive even if every user is correctly authenticated. Use role-based access control with permissions tied to job responsibilities, grant only the minimum access needed, separate sensitive duties where appropriate, and review permissions regularly.',
        explanation: 'Strong identity verification does not guarantee that granted permissions are appropriate.'
    },
    {
        id: 'dns-t1-written-q11', type: 'written_answer',
        questionText: 'A department proposes relying on a firewall as its only security measure for a system holding personal data. Explain why a firewall alone is insufficient and describe a layered set of complementary protections.',
        modelAnswer: 'A firewall can filter some network traffic but does not automatically secure accounts, application logic, data, endpoints, or staff behavior. A layered approach can include secure application development and patching, MFA and least-privilege access, encryption and protected backups, endpoint safeguards, network segmentation, logging and monitoring, staff awareness, and an incident response plan.',
        explanation: 'Defense in depth uses complementary safeguards so a failure in one control does not leave the system unprotected.'
    },
    {
        id: 'dns-t1-written-q12', type: 'written_answer',
        questionText: 'A university discovers suspicious access to its research network. Outline sensible incident-response actions from initial detection through recovery, and explain why verified backups and activity logs are useful.',
        modelAnswer: 'Validate and report the alert, assess scope, contain affected accounts and systems, preserve evidence, investigate the entry path, eradicate malicious access, and recover systems using clean verified backups. Monitor closely after restoration and review lessons to improve controls. Logs help reconstruct activity and determine scope; verified backups provide a trusted recovery source.',
        explanation: 'Incident handling combines detection, containment, investigation, eradication, recovery, and follow-up improvements.'
    }
];
