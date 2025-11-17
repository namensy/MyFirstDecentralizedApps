'use client'

import Image from 'next/image'
import { useAccount, useConnect, useDisconnect, useEnsAvatar, useEnsName } from 'wagmi'
import { Button, Dialog, DialogPanel, DialogTitle } from '@headlessui/react'
import { useState } from 'react'
import Link from 'next/link'
import { GoogleLogin } from './GoogleLogin'


export const MetamaskButton = () => {
  const { address } = useAccount()
  const { connectors, connect } = useConnect()
  const { disconnect } = useDisconnect()
  const { data: ensName } = useEnsName({ address })
  const { data: ensAvatar } = useEnsAvatar({ name: ensName! })
  const [isOpen, setIsOpen] = useState<boolean>(false)

  return (
    <div className='fel'>
      {address ? (
        <div className='flex gap-3'>
          {ensAvatar && <Image src={ensAvatar} alt='ENS Avatar' />}
          <div className="px-4 py-2 border-gray-500 border rounded-xl shadow-md">
            {ensName ? `${ensName} (${address})` : address.slice(0, 6) + '...' + address.slice(-4)}
          </div>
          <Button className="px-4 py-2 border-gray-500 border rounded-xl shadow-md" onClick={() => disconnect()}>Disconnect</Button>
        </div>
      ) : (
        <>
          <div className='flex gap-3'>
            <Image src="/images/wallet.png" alt='Wallet icon' width={24} height={24} className='invert' />
            <Button onClick={() => setIsOpen(true)}>Connect Wallet</Button>
          </div>
          <Dialog open={isOpen} onClose={() => setIsOpen(false)} className="relative z-50">
            <div className="fixed inset-0 flex w-screen items-center justify-center p-4">
              <DialogPanel className="max-w-lg space-y-8 border bg-black text-white shadow-md p-10 rounded-xl">
                <div className='flex justify-between items-center'>
                  <DialogTitle className="">Connect Wallet</DialogTitle>
                  <Button onClick={() => setIsOpen(false)} type='button' aria-label='Close Connect Wallet'>
                    <Image src="/images/close.png" alt='' width={24} height={24} className='invert' />
                  </Button>
                </div>
                {connectors.map(connector => (
                  <div key={connector.uid}>
                    <Button onClick={() => connect({ connector })} className="flex items-center gap-2 w-full px-4 py-3 border border-gray-600 rounded-lg hover:bg-gray-800 transition-colors">
                      <Image src={connector.icon || "/images/metamask-icon.svg"} width={24} height={24} alt='Metamask icon' />
                      Connect via {connector.name}
                    </Button>
                  </div>
                ))}
                <a href="https://metamask.io/download" target='_blank' className="flex justify-center items-center gap-2 w-full hover:-translate-y-0.5 transition">
                  <Image src="/images/wallet.png" alt='Wallet icon' width={20} height={20} className='brightness-150 invert-40' />
                  <span className='tracking-wide text-[#808080]'>Don&apos;t have a wallet ?</span>
                  <p className='text-center mb-0 text-[#808080]'>or</p>
                </a>
                <GoogleLogin />
              </DialogPanel>
            </div>
          </Dialog>
        </>
      )}
    </div>
  )
}