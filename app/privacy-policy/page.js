import LegalLayout from '../components/LegalLayout';
import {privacy} from '../legal-content';
export const metadata={title:'Privacy Policy | EBHAGYAA',description:'How EBHAGYAA handles WhatsApp enquiries, website information and third-party services for visitors to ebhagyaa.com.',alternates:{canonical:'https://ebhagyaa.com/privacy-policy'}};
export default function PrivacyPage(){return <LegalLayout kind="privacy" title="Privacy Policy" subtitle="Straightforward information about your enquiries, communications and privacy choices." sections={privacy}/>;}