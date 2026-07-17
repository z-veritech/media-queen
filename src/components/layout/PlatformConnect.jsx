import { useLocation } from 'react-router-dom';
import ConnectSection from '../sections/ConnectSection';
import { shouldRenderShellConnect } from '../../utils/connect';

/** Single platform-wide connect strip — rendered once per page via AppShell. */
export default function PlatformConnect() {
  const { pathname } = useLocation();

  if (!shouldRenderShellConnect(pathname)) {
    return null;
  }

  return <ConnectSection context="page" />;
}
