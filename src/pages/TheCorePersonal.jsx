import RolePageLayout from '../components/sections/RolePageLayout';
import { ROLE_PAGES } from '../data/rolePages';

export default function TheCorePersonal() {
  return <RolePageLayout roleId="the-core-personal" data={ROLE_PAGES['the-core-personal']} />;
}
