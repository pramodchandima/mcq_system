export const questions_dns_written_practice = [
    {
        id: 'dns-written-q01', type: 'written_answer',
        questionText: 'In RSA, everyone knows the public exponent e and modulus n. Why is an attacker unable to easily calculate the private exponent d?',
        modelAnswer: 'For properly sized RSA keys, recovering the private exponent requires factoring the large modulus n into its prime factors p and q. This allows calculation of φ(n), which is needed to derive d. Factoring a sufficiently large RSA modulus is computationally infeasible for classical computers.',
        explanation: 'RSA security relies on the difficulty of factoring a large, well-generated modulus; small or poorly generated keys are not secure.'
    },
    {
        id: 'dns-written-q02', type: 'written_answer',
        questionText: 'Consider a simplified RSA system with p = 7, q = 11, e = 13, and plaintext M = 5. (i) Calculate n and Euler’s totient φ(n). (ii) Explain why these parameters are unsuitable for real-world applications.',
        modelAnswer: '(i) n = p × q = 7 × 11 = 77. φ(n) = (p − 1)(q − 1) = 6 × 10 = 60.\n(ii) The primes are tiny, so n can be factored quickly and the private key recovered. The modulus also permits only small message values, and textbook RSA without secure padding is deterministic and vulnerable to attacks. Real systems use large keys and secure padding schemes.',
        explanation: 'The prompt asks for parameter calculations and a security assessment. Basic RSA should not be used without a suitable padding scheme.'
    },
    {
        id: 'dns-written-q03', type: 'written_answer',
        questionText: 'Diffie–Hellman lets two parties establish a shared secret without transmitting it. Does this guarantee that Nimali is communicating with Saman and not an attacker? Explain.',
        modelAnswer: 'No. Basic Diffie–Hellman does not authenticate the parties. An attacker can perform a man-in-the-middle attack, establishing one shared secret with Nimali and another with Saman, then relaying and potentially reading or changing messages. Authenticate the exchange using digital signatures and trusted certificates or another authenticated key exchange protocol.',
        explanation: 'Key agreement creates shared key material; authentication is needed to bind the exchange to the intended identities.'
    },
    {
        id: 'dns-written-q04', type: 'written_answer',
        questionText: 'Alice and Bob intend to establish a shared secret using Diffie–Hellman. Assume an attacker can intercept and modify messages. Explain how the key exchange could be compromised and propose a suitable improvement.',
        modelAnswer: 'The attacker can intercept and replace the exchanged public values, creating separate shared keys with Alice and Bob. The attacker can then relay, read, or alter messages between them. Use authenticated Diffie–Hellman: for example, sign the exchanged values with digital signatures and validate the signers’ certificates, or use a proven authenticated key exchange protocol.',
        explanation: 'Authentication protects the public key exchange from substitution by an active attacker.'
    },
    {
        id: 'dns-written-q05', type: 'written_answer',
        questionText: 'A security assessment identifies these risks: unauthorized access (likelihood 4, impact 5), malware infection (likelihood 3, impact 4), and hardware failure (likelihood 2, impact 5). (i) Calculate each risk score and identify the highest-priority risk. (ii) Recommend a suitable control for that risk and justify it.',
        modelAnswer: '(i) Unauthorized access: 4 × 5 = 20. Malware infection: 3 × 4 = 12. Hardware failure: 2 × 5 = 10. Unauthorized access is highest priority with a score of 20.\n(ii) Use MFA and least-privilege access. MFA reduces the chance that stolen passwords alone enable access; least privilege limits what an attacker can do if an account is compromised.',
        explanation: 'With the stated risk model, score equals likelihood multiplied by impact. Controls should address both access likelihood and potential impact.'
    },
    {
        id: 'dns-written-q06', type: 'written_answer',
        questionText: 'A university Examination Management System stores student information, marks, and academic records. Incidents include: (1) an unauthorized person downloads confidential student records; (2) examination marks are changed without authorization; (3) the system is unavailable to academic staff during examinations. For each incident, identify the compromised security objective, explain why, and recommend an appropriate control.',
        modelAnswer: '(1) Confidentiality: private records were disclosed to an unauthorized person. Use encryption at rest and in transit, MFA, and least-privilege access controls.\n(2) Integrity: marks were changed without authorization. Use role-based access control, audit logging, and integrity checks such as protected hashes or digital signatures where appropriate.\n(3) Availability: authorized staff could not use the system when needed. Use resilient infrastructure such as redundancy, capacity and DDoS protections, tested recovery plans, and regular verified backups.',
        explanation: 'The CIA objectives are confidentiality (prevent unauthorized disclosure), integrity (prevent or detect improper changes), and availability (ensure access when needed).'
    }
];
