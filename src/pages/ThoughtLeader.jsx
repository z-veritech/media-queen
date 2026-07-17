import RolePageLayout from '../components/sections/RolePageLayout';
import { ROLE_PAGES } from '../data/rolePages';

export default function ThoughtLeader() {
  return <RolePageLayout roleId="thought-leader" data={ROLE_PAGES['thought-leader']} />;
}
