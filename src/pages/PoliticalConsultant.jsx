import RolePageLayout from '../components/sections/RolePageLayout';
import { ROLE_PAGES } from '../data/rolePages';

export default function PoliticalConsultant() {
  return <RolePageLayout roleId="political-consultant" data={ROLE_PAGES['political-consultant']} />;
}
