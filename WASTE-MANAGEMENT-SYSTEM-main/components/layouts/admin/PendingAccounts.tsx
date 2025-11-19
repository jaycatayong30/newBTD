"use client"
import React, { useState } from 'react'
import Navbar from '../../molecule/Navbar'
import PendingAccountsTable from '@/components/molecule/pending-accounts/PendingAccounts'
import Inputs from '@/components/atoms/Inputs'
import Button from '@/components/atoms/Button'
import useModalOpener from '@/hooks/useModalOpener'
import ViewPendingAccModal from '@/components/atoms/modals/pending-account/ViewPendingAccModal'
import ViewPendingInspectorModal from '@/components/atoms/modals/pending-account/ViewPendingInspectorModal'
const PendingAccounts = () => {
  const [refresh, setRefresh] = useState(false);
  const {openAndCloseModal, modalAtrributes} =useModalOpener()
  const [search, setSearch] = useState("");
  return (
    <div className='h-full w-full select-none'>
    {modalAtrributes.isOpen && modalAtrributes.whatModal == "view_pending_acc" && <ViewPendingAccModal/>}
    {modalAtrributes.isOpen && modalAtrributes.whatModal == "view_pending_inspector" && <ViewPendingInspectorModal/>}
      <Navbar title="Pending Accounts" description="Manage pending accounts" >
        <>
           <Inputs setValue={setSearch}/>
           <Button title="Refresh" icon="material-symbols:refresh"
             createTrigger={() => setRefresh(!refresh)} />
        </>
      </Navbar>

     <div className='p-7 w-full'>
         <PendingAccountsTable refresh={refresh} search={search} />
     </div>
    </div>
  )
}

export default PendingAccounts;
