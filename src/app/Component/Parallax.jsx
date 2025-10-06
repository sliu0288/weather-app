"use client"
import { ParallaxProvider } from 'react-scroll-parallax';

export default function Parallax({ children }) {
    return (
        <ParallaxProvider>
            {children}
        </ParallaxProvider>
    )
}