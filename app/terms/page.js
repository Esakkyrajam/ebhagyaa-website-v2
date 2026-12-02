import LegalLayout from '../components/LegalLayout';
import {terms} from '../legal-content';
export const metadata={title:'Terms & Conditions | EBHAGYAA',description:'Read the terms for using EBHAGYAA’s website, requesting marketing services, advertising budgets and digital marketing results.',alternates:{canonical:'https://ebhagyaa.com/terms'}};
export default function TermsPage(){return <LegalLayout kind="terms" title="Terms & Conditions" subtitle="The essentials you should know when visiting our website or exploring our services." sections={terms}/>;}