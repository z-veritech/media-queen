import RolePageLayout from '../components/sections/RolePageLayout';
import { ROLE_PAGES } from '../data/rolePages';

export default function MediaPowerhouse() {
  return <RolePageLayout roleId="media-powerhouse" data={ROLE_PAGES['media-powerhouse']} />;
}
