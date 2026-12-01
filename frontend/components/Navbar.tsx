"use client"
import Link from 'next/link'
import { Button } from './ui/button'
import Logo from './Logo'
import { useRouter } from 'next/navigation'
import { authClient } from '@/lib/auth-client'
import { signOut } from 'better-auth/api'
import { toast } from 'sonner'
import { SiGithub } from "react-icons/si";

const Navbar = () => {

    const menuItems = [
        { name: 'Chat', href: '/chat' },
        { name: 'Features', href: "/#features" },
        { name: 'Pricing', href: '/#pricing' },
        { name: 'ContactUs', href: '/contactUs' },
    ]

    const { data: session } = authClient.useSession()
    const router = useRouter()

    const handleLogout = async () => {
    try {
      if (session) {
        await signOut();
        router.push("/login")
        toast.success("Logout successfully")
      } else {
        toast.error("No user found to logout")
      }
    } catch (error) {
      toast.error("Something went wrong")
    }
  }


  return (
    <header>
        <nav>
            <div className='flex flex-row justify-evenly w-full h-24 px-6'>
                  <div className="flex w-60 items-center">
                      <Link href="/" aria-label="home" className="flex items-center gap-[3px]">
                          <Logo className="h-12 w-12" />
                          <span className="-ml-0.9 text-lg font-bold">Scrapernoir</span>
                      </Link>
                  </div>
                <div className='flex'>
                    <ul className='font-mono space-y-6 text-base lg:flex lg:gap-8 lg:space-y-0 lg:text-md items-center'>
                    {menuItems.map((item,index)=>(
                        <li key={index}>
                            <Link href={item.href} className='text-muted-foreground hover:text-accent-foreground block duaration-150'>
                                <span>{item.name}</span>
                            </Link>
                        </li>
                    ))}
                    </ul>
                </div>
                <div className='flex items-center gap-2 text-md'>
                    {session ? (
                  <>
                    <Button
                      size="sm"
                      className="w-[100px]"
                      onClick={(()=>router.push("/chat"))}
                    >
                      Dashboard
                    </Button>
                  </>
                ) : (
                  <>
                    <Button variant="outline" size="sm">
                      <Link href="/signup">Signup</Link>
                    </Button>
                    <Button size="sm" className="w-[80px]">
                      <Link href="/login">Login</Link>
                    </Button>
                  </>
                )}
                <Link
                href="https://github.com/LuvSharma007/NotesmanAI"
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full flex-col space-y-3 sm:flex-row sm:gap-3 sm:space-y-0 md:w-fit lg:pl-6 cursor-pointer">
                <SiGithub size={22} />
                {/* <span className='text-sm'>14.5K</span> */}
              </Link>
                </div>
            </div>
        </nav>
    </header>
  )
}

export default Navbar

