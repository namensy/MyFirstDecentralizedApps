import Image from "next/image"

const Nav = () => {
  return (
    <nav className="flex justify-between items-center h-16">
      <div><Image src="/images/rabbit.png" width={32} height={32} alt="Rabbit Logo" className="ml-10" /></div>
      <div>Hello</div>
    </nav>
  )
}

export default Nav