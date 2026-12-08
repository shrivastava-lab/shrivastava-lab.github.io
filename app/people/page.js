// 'use client'
// import React from 'react'
// import Image from 'next/image'
// import content from './_data'
// import Link from 'next/link'

// function PeopleComponent() {
//   const renderHeader = () => (
//     <div className='h-72 w-full relative -z-10'>
//       <div className='h-full w-full bg-people-hero bg-local bg-no-repeat bg-cover bg-center brightness-50' />
//       <h1 className='text-5xl lg:text-7xl  top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-serif text-white absolute'>People</h1>
//     </div>
//   )
//   const renderStudentData = (studentType = 'Postdoctoral Fellows') => {
//   const students = content.students[studentType] || []   
//   const isSingle = students.length === 1
//   return (
//     <div className='mt-10'>
//       <p className='text-red-800 font-bold text-xl py-5 underline'>{studentType}</p>
//       <div className={`flex flex-col md:flex-row xl:flex-row items-base flex-wrap ${isSingle ? 'justify-center' : 'justify-normal'}`}>
//         {content.students[studentType].map((student, index) => (
//           <section key={index} className='basis-1/3 py-5 md:px-5 xl:p-5'>
//             <Image src={student.photo} alt={student.name} className='w-96 h-auto md:h-auto md:w-72 xl:h-auto xl:w-96 py-5' />
//             <p className='text-red-800 text-lg py-2'>{student.name}</p>
//             <p className='px-1'>{student.about}</p>
//           </section>
//         ))}
//       </div>
//     </div>
//   )
// }

//   const renderContent = () => (
//     <div className='xl:px-80 md:px-12 px-8 py-10 font-serif text-center '>
//       <div className='flex flex-col md:flex-row xl:flex-row items-center justify-between'>
//         <section className='basis-1/3'>
//           <Image src={content.profile_picture} alt='Abhishek sh' className='w-full py-5' />
//           <p className='text-red-800 font-bold text-lg py-2'>Abhishek Shrivastava, PhD</p>
//           <p className='px-4'>Associate Professor, Arizona State University (2019 - current)</p>
//           <p className='px-4 mb-2'>Postdoctoral Fellow, Harvard University (2013 - 2019)</p>
//           <Link
//             href='https://drive.google.com/file/d/1QsZp7pipkZkVfhAIc45c4M69Hs40au90/view?usp=sharing'
//             className='text-custom-red border-custom-red border-2 px-24 md:px-12 py-1 text-lg rounded'
//           >
//             Link to full CV
//           </Link>
//         </section>
//         <section className='basis-2/3'>
//           <div className='px-4 mt-4 md:px-12 xl:px-12'>
//             {content.about.map((paragraph, index) => (
//               <p key={index} className='py-2'>
//                 {paragraph}
//               </p>
//             ))}
//           </div>
//         </section>
//       </div>
//       {/*{renderStudentData('Lab Members')}*/}
//       {renderStudentData('Lab Members')}
//       {/*{renderStudentData('Undergraduate Researchers')}*/}
//       {renderStudentData('Lab alumni')}
//     </div>
//   )

//   return (
//     <div>
//       {renderHeader()}
//       {renderContent()}
//     </div>
//   )
// }

// export default PeopleComponent

'use client'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import content from './_data'

function PersonModal({ person, onClose }) {
  const closeRef = useRef(null)

  // Close with the Escape key, stop the page behind from scrolling, and put focus on the close button.
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [onClose])

  return (
    <div
      className='fixed inset-0 z-[60] bg-gray-900/60 flex items-end sm:items-center justify-center sm:p-6'
      onClick={onClose}
    >
      <div
        role='dialog'
        aria-modal='true'
        aria-labelledby='person-name'
        className='relative bg-white w-full sm:max-w-2xl max-h-[90vh] overflow-y-auto rounded-t-lg sm:rounded-lg p-6 sm:p-8'
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          type='button'
          onClick={onClose}
          aria-label='Close'
          className='absolute right-3 top-3 p-2 text-gray-500 hover:text-gray-900'
        >
          <svg width='22' height='22' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round'>
            <path d='M6 6l12 12M18 6L6 18' />
          </svg>
        </button>
        <div className='flex flex-col sm:flex-row gap-6'>
          <Image src={person.photo} alt={person.name} className='w-32 h-32 sm:w-40 sm:h-40 shrink-0' />
          <div>
            <h3 id='person-name' className='text-2xl font-semibold text-gray-900'>
              {person.name}
            </h3>
            <p className='text-gray-500'>{person.role}</p>
            {person.focus && <p className='text-custom-red text-sm mt-2'>{person.focus}</p>}
            <p className='text-gray-700 leading-relaxed mt-4'>{person.about}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function PeopleComponent() {
  const [selected, setSelected] = useState(null)
  const [showFullBio, setShowFullBio] = useState(false)
  const { pi, members, alumni } = content
  const closeModal = useCallback(() => setSelected(null), [])

  const renderHeader = () => (
    <div className='bg-[#f3f4f6] border-b border-gray-200'>
      <div className='xl:px-80 md:px-12 px-6 pt-10 pb-8 md:pt-16 md:pb-12'>
        <h1 className='font-semibold text-4xl sm:text-5xl md:text-6xl text-gray-800'>People</h1>
      </div>
    </div>
  )

  const renderPI = () => (
    <section className='flex flex-col md:flex-row gap-8 md:gap-10'>
      <Image src={pi.photo} alt={pi.name} className='w-48 h-48 md:w-56 md:h-56 shrink-0' />
      <div>
        <h2 className='text-2xl font-semibold text-gray-900'>{pi.name}</h2>
        <p className='text-gray-600 mt-1'>Principal Investigator</p>
        {pi.positions.map((position) => (
          <p key={position} className='text-gray-600'>
            {position}
          </p>
        ))}
        <div className='mt-4 space-y-3 text-gray-800 leading-relaxed'>
          {(showFullBio ? pi.about : pi.about.slice(0, 1)).map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
        <div className='mt-4 flex flex-wrap gap-x-6 gap-y-2'>
          {pi.about.length > 1 && (
            <button type='button' onClick={() => setShowFullBio(!showFullBio)} className='text-custom-red underline'>
              {showFullBio ? 'Show less' : 'Full bio'}
            </button>
          )}
          <a href={pi.cv} target='_blank' rel='noopener noreferrer' className='text-custom-red underline'>
            Full CV
          </a>
          <a href={pi.scholar} target='_blank' rel='noopener noreferrer' className='text-custom-red underline'>
            Google Scholar
          </a>
        </div>
      </div>
    </section>
  )

  const renderMembers = () => (
    <section className='mt-14'>
      <h2 className='text-2xl font-semibold text-custom-red border-b border-gray-300 pb-1'>Lab members</h2>
      <p className='text-gray-600 mt-3'>Select a person to read their full bio.</p>
      <ul className='mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-8'>
        {members.map((person) => (
          <li key={person.name}>
            <button
              type='button'
              onClick={() => setSelected(person)}
              className='group text-left w-full'
              aria-haspopup='dialog'
            >
              <Image src={person.photo} alt={person.name} className='w-full max-w-[160px] h-auto' />
              <p className='mt-3 font-semibold text-gray-900 group-hover:text-custom-red group-hover:underline'>
                {person.name}
              </p>
              <p className='text-sm text-gray-500'>{person.role}</p>
              <p className='text-sm text-gray-700 mt-1 leading-snug'>{person.focus}</p>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )

  const renderAlumni = () => (
    <section className='mt-16'>
      <h2 className='text-2xl font-semibold text-custom-red border-b border-gray-300 pb-1'>Alumni</h2>
      <ul className='mt-6 grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-6'>
        {alumni.map((person) => (
          <li key={person.name} className='text-center'>
            <Image src={person.photo} alt={person.name} className='w-20 h-20 sm:w-24 sm:h-24 mx-auto' />
            <p className='mt-2 text-sm font-semibold text-gray-900 leading-tight'>{person.name}</p>
            {person.role && <p className='text-xs text-gray-500'>{person.role}</p>}
          </li>
        ))}
      </ul>
    </section>
  )

  return (
    <div>
      {renderHeader()}
      <div className='xl:px-80 md:px-12 px-6 py-10 md:py-12'>
        {renderPI()}
        {renderMembers()}
        {renderAlumni()}
      </div>
      {selected && <PersonModal person={selected} onClose={closeModal} />}
    </div>
  )
}

export default PeopleComponent