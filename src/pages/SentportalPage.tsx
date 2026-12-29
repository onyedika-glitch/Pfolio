import React from 'react'
import CaseStudyLayout from '../components/CaseStudyLayout'

export default function SentportalPage() {
  return (
    <CaseStudyLayout
      eyebrow="Case Study · Desktop App · Security"
      headline={<>SENTPORTAL<br />Encrypted Transcript Portal</>}
      subhead="A Windows desktop app for the Department of Software Engineering at FUTO. Class advisors keep student results, the HOD signs transcripts on the department letterhead, and every record is encrypted on the department's own computers, with no cloud database."
      metrics={[{ value: '0', label: 'Cloud databases' }, { value: '40', label: 'Automated test files' }, { value: 'Per-field', label: 'Encryption of every record' }, { value: 'Offline', label: 'Grade sheet OCR' }]}
      metaItems={[
        { label: 'Category', value: 'Desktop App · Education · Security' },
        { label: 'Role', value: 'Lead developer' },
        { label: 'Stack', value: 'Electron · Next.js · React · TypeScript · Hono · PGlite · Drizzle ORM · libsodium · Tesseract.js · Python' },
      ]}
      projectDetails={[
        { label: 'Client', value: 'Dept. of Software Engineering, FUTO' },
        { label: 'Type', value: 'Results & transcript system' },
        { label: 'Platforms', value: 'Windows desktop + Python relay' },
        { label: 'Role', value: 'Lead developer' },
        { label: 'Status', value: 'Built for the department (private repo)' },
      ]}
      breadcrumbLabel="SENTPORTAL: Encrypted Transcript Portal"
      overviewProblem="Student results lived in scattered Excel sheets and photos of printed grade reports. Making a transcript meant working out GPAs by hand, and the records had no real protection. The department needed one system that advisors on different laptops could share, without handing student data to a cloud provider."
      overviewRole="I designed and built the whole system: the Electron desktop app and its screens, the API that runs on the department's server computer, the encryption library, the relay that connects laptops to the server, offline OCR for grade report photos, Excel import and export, transcript PDFs, the Windows installer with automatic updates, and the CI that tests every change."
      archTitle="Architecture"
      archSubhead="One desktop app in three roles, a sealed relay, and encryption everywhere."
      archCards={[
        { num: 'Layer 01', icon: 'fa-desktop', title: 'Electron Desktop App', desc: 'Next.js and React screens built as static files inside Electron. The same installer runs as the HOD\'s server computer or an advisor\'s laptop, chosen on first run.' },
        { num: 'Layer 02', icon: 'fa-server', title: 'Department Server', desc: 'A Hono API with PGlite (Postgres in WebAssembly) and Drizzle ORM, running inside the app on the department\'s computer. It stores only ciphertext and makes a backup every day.' },
        { num: 'Layer 03', icon: 'fa-shield-halved', title: 'Encryption Library', desc: 'libsodium: XChaCha20-Poly1305 for every value, sealed boxes to share the key with approved devices, Argon2id for the recovery code and BLAKE2b keyed hashes for lookups.' },
        { num: 'Layer 04', icon: 'fa-tower-broadcast', title: 'Sealed Relay', desc: 'A single-file Python relay on PythonAnywhere passes sealed envelopes between laptops and the server. It can\'t read them, keeps them for two minutes at most and answers 404 without a key.' },
      ]}
      codeFilename="encrypt-text.ts"
      codeLines={[
        ['export function encryptText(key, keyVersion, plainText, location) {', '01'],
        ['  const sodium = useSodium()', '02'],
        ['  const nonce = sodium.randombytes_buf(nonceLength)', '03'],
        ['  const header = buildHeader(keyVersion, nonce)', '04'],
        ['  // bind the value to its table, row and field', '05'],
        ['  const aad = joinEncryptedValue(header, locationToBytes(location))', '06'],
        ['', '07'],
        ['  const ciphertext = sodium.crypto_aead_xchacha20poly1305_ietf_encrypt(', '08'],
        ['    stringToBytes(plainText), aad, null, nonce, key,', '09'],
        ['  )', '10'],
        ['  return bytesToText(joinEncryptedValue(header, ciphertext))', '11'],
        ['}', '12'],
      ]}
      pullQuote="Not the hosting company, not someone with a copy of the database, not even the developers can read a student's grades."
      decisionCards={[
        { num: '01', title: 'Values Bound to Their Place', desc: 'Every encrypted grade carries its table, row and field as associated data, so copying one student\'s grade onto another student\'s row fails to decrypt instead of showing a wrong result.' },
        { num: '02', title: 'HOD Approves Each Computer', desc: 'A new laptop waits until the HOD approves it. Approval seals the department key for that one device\'s public key; revoking a device ends its sessions at once.' },
        { num: '03', title: 'OCR Without the Cloud', desc: 'Photos of official grade reports are read on the computer with Tesseract.js. The app rebuilds the table grid, turns sideways pages, re-reads unclear numbers and checks them against the totals.' },
        { num: '04', title: 'Installer That Updates Itself', desc: 'GitHub Actions builds the Windows installer with electron-builder and runs the built app\'s self-test. electron-updater installs new versions when the computer is idle.' },
      ]}
      resultCards={[
        { value: '0', label: 'Cloud databases holding student data' },
        { value: '40', label: 'Automated test files in CI' },
        { value: 'PDF', label: 'HOD-signed transcripts on the letterhead' },
        { value: 'Excel', label: 'Class workbooks with GPA and CGPA' },
      ]}
      resultBody="The department now keeps results in one encrypted system. Advisors upload the university's result workbooks or photos of grade reports, the app works out GPAs, CGPAs and carryovers, and the HOD produces signed transcript PDFs in minutes."
      founderNote1="I built SENTPORTAL for my own department. The hardest part wasn't the screens: it was making strong encryption invisible to people who just want to enter results and print a transcript."
      founderNote2="Keeping everything on the department's own computers, with a relay that can't read what it carries, meant the school never had to trust a cloud provider with student records."
      nextCaseTitle="Japa Coach: AI IELTS Practice"
      nextCaseDesc="AI IELTS coach for Nigerians: speak answers out loud and get an estimated band with sentence-level fixes."
      nextCaseLink="/work/japa-coach"
      accentColor="#0A993A" heroBg="#044111" codeBg="#03300D"
    />
  )
}
