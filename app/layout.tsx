import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Tanveer Ahmed - Full-Stack Software Developer',
  description: 'Full-stack software developer specializing in ASP.NET Core Web API, C#, Entity Framework Core, React, Redux, and Clean Architecture.',
  keywords: 'Full-Stack Developer, Software Developer, ASP.NET Core, C#, React, Redux, Entity Framework Core, SQL Server, Web Development',
  authors: [{ name: 'Tanveer Ahmed' }],
  icons: {
    icon: '/logo.svg',
    apple: '/logo.svg',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://tanveer-ahmed.vercel.app',
    title: 'Tanveer Ahmed - Full-Stack Software Developer',
    description: 'Full-Stack Software Developer — Building enterprise web applications with ASP.NET Core and React',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tanveer Ahmed - Full-Stack Software Developer',
    description: 'Software developer building robust backend APIs and scalable frontend architectures',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Header />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}