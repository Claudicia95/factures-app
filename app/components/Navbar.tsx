"use client"
import Link from 'next/link';
import { usePathname } from 'next/dist/client/components/navigation';
import { UserButton, useUser } from '@clerk/nextjs';
import { Layers } from 'lucide-react';
import { useEffect } from 'react';
import { checkAndAddUser } from '../actions';

const Navbar = () => {
    const pathname = usePathname()
    const {user} = useUser()
    const navLink = [
        {
            href: "/",
            label: "Factures",
        },
    ];

    useEffect(() => {
       if(user?.primaryEmailAddress?.emailAddress && user.fullName) {
        checkAndAddUser(user.primaryEmailAddress.emailAddress, user.fullName)
       }
    }, [user])
    
    
const authLink = (href: string) => 
    pathname.replace(/\/$/, "") === href.replace(/\/$/, "");

const renderLinks = (className: string) => 
    navLink.map(({ href, label }) => {
        return <Link href={href} key={href} className={`${className} ${authLink(href) ? "text text-accent" : "text-accent-content"}`}>
            {label}
        </Link>
    }
)

  return (
    <div className='border-b border-base-300 px-5 md:px-[10%] py-4'>
        <div className='flex justify-between items-center'>
            <div className='flex items-center'>
                <div className='bg-accent-content text-accent rounded-full p-2'>
                    <Layers className="w-6 h-6" />
                </div>
                    <span className='ml-3 font-bold text-2xl italic'>
                        meR<span className='text-secondary'>ciuM</span>
                    </span>                
            </div>
            <div className='flex space-x-4 items-center'>
                {renderLinks("btn btn-ghost")}
                <UserButton />
            </div>
        </div>
   </div>
  )
}
export default Navbar