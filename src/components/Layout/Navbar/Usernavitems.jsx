import { UserIcon, BoxIcon, LockIcon, CardIcon, HomeIcon, LogoutIcon } from '@/utils/reactIcons'
import React from 'react'
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { useSelector } from 'react-redux'


const userNavItems = [
    {
        name: "Personal details",
        Icon: <UserIcon/>,
        link: "/profile",
    },
    {
        name: "View Orders",
        Icon: <BoxIcon/>,
        link: "/order",
    },
    {
        name: "Change Password",
        Icon: <LockIcon/>,
        link: "/password",
    },
    {
        name: "Payment methods",
        Icon: <CardIcon/>,
        link: "/paymenr",
    },
    {
        name: "Manage Addresses",
        Icon: <HomeIcon/>,
        link: "/addresses",
    },
    {
        name: "Logout",
        Icon: <LogoutIcon/>,
        link: "/logout",
    },
]

const Usernavitems = ({showNavbar, currenturl}) => {
    const {userdetails} = useSelector((state) => state.users);

  return (
    <Popover>
    <PopoverTrigger asChild>
      <Button variant="bg-secondary" className="bg-none">
      <UserIcon
                className={`text-2xl ${
                  showNavbar || currenturl ? "text-black" : "text-white"
                }`}
              />
      </Button>
    </PopoverTrigger>
    <PopoverContent>
        {userdetails ? (
             <div className="grid gap-4">
             {userNavItems.map((items) => (
                 <section key={items.name} className="flex gap-2 items-center cursor-pointer hover:text-gray-500">
             <aside className='text-2xl'>
                 {items.Icon}
             </aside>
             <aside>
                 {items.name}
             </aside>
            </section>
             ))}
            </div>
        ) : (
            <div className='space-y-3'>
                <h4>Hi, TooCommerce</h4>
                <Button className="w-full">
                    LogIn
                </Button>
            </div>
           
        )}
      
    </PopoverContent>
  </Popover>
  )
}

export default Usernavitems