import './globals.css';
import type {Metadata} from 'next';
import type {ReactNode} from 'react';
import {Shell} from '../components/Shell';
export const metadata:Metadata={title:{default:'French Fry Co. | Loaded Fries. Loaded Cravings.',template:'%s | French Fry Co.'},description:'An unofficial French Fry Co. website concept for Nagpur. Explore loaded fries and franchise inquiries.'};
export default function Layout({children}:{children:ReactNode}){return <html lang="en"><head><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/><link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800;900&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet"/></head><body><Shell>{children}</Shell></body></html>}
