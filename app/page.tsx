"use client"

import { useState } from "react"
import { Header, Footer, ServiceCards, Agenda, BlogSection, FollowUs } from "@/components/animated"
import { GardeForm } from "@/components/dsfr/garde-form"
import { ComportementalisteForm } from "@/components/dsfr/comportementaliste-form"

export default function Home() {
  const [activeForm, setActiveForm] = useState<"garde" | "comportementaliste" | null>(null)

  const showForm = (formType: "garde" | "comportementaliste") => {
    setActiveForm(formType)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const hideForm = () => {
    setActiveForm(null)
  }

  return (
    <>
      <Header onShowForm={showForm} />

      <main role="main" id="content">
        {activeForm === null && (
          <>
            <ServiceCards onShowForm={showForm} />
            <Agenda />
            <BlogSection />
          </>
        )}

        {activeForm === "garde" && <GardeForm onBack={hideForm} />}

        {activeForm === "comportementaliste" && <ComportementalisteForm onBack={hideForm} />}
      </main>

      <FollowUs />
      <Footer />
    </>
  )
}
