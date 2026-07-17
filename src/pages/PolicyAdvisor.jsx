import RolePageLayout from '../components/sections/RolePageLayout';
import { ROLE_PAGES } from '../data/rolePages';

export default function PolicyAdvisor() {
  return <RolePageLayout roleId="policy-advisor" data={ROLE_PAGES['policy-advisor']} />;
}
