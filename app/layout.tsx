import type {Metadata} from 'next';import './globals.css';import Navbar from '@/components/Navbar';import Footer from '@/components/Footer';
export const metadata:Metadata={title:'NarostackDigital | IT Software, Cloud & Cybersecurity',description:'Professional IT products, cybersecurity, cloud, software development, automation, and consulting services.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><Navbar/><main>{children}</main><Footer/></body></html>}
