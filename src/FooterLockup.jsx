import svg from './assets/footer-lockup.svg.html?raw';
export default function FooterLockup() {
  return <div dangerouslySetInnerHTML={{ __html: svg }} />;
}
