// import React from 'react'
// import content from './_data.json'

// function PublicationComponent() {
//   const renderHeader = () => (
//     <div className='h-72 w-full relative -z-10'>
//       <div className='h-full w-full bg-publication-hero bg-local bg-no-repeat bg-cover bg-center brightness-50' />
//       <h1 className='text-5xl lg:text-7xl  top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-serif text-white absolute'>Publications</h1>
//     </div>
//   )

//   const renderContent = () => (
//     <div className='xl:px-80 md:px-12 px-6 py-10 font-serif'>
//       <p className='text-xl text-custom-red my-5'>
//         Google Scholar{' '}
//         <a href='https://scholar.google.com/citations?user=0nHQjzwAAAAJ&hl=en' className='underline font-bold'>
//           link
//         </a>
//       </p>
//       {content.map((item, index) => (
//         <div key={index}>
//           <h1 className='text-xl font-sans text-custom-red'>{item.year}</h1>
//           <div className='pl-16 py-4'>
//             {item.publications.map((publication, index) => (
//               <div key={index} className='py-4'>
//                 <h1 className='text-base font-serif'>
//                   {publication.index}.&ensp;{publication.journal}
//                 </h1>
//               </div>
//             ))}
//           </div>
//         </div>
//       ))}
//     </div>
//   )

//   return (
//     <div>
//       {renderHeader()}
//       {renderContent()}
//     </div>
//   )
// }

// export default PublicationComponent


import React from 'react'
import publications from './_data.json'

// Newest year first. Within a year, papers keep the order they have in _data.json.
const sorted = [...publications].sort((a, b) => b.year - a.year)

// Numbering is automatic: the oldest paper is 1, the newest gets the highest number.
const numbered = sorted.map((pub, i) => ({ ...pub, number: sorted.length - i }))

const years = [...new Set(numbered.map((pub) => pub.year))]

// Each title opens that paper on Google Scholar (an exact-title search), unless a "scholar" URL is given in _data.json.
const scholarUrl = (pub) => pub.scholar || `https://scholar.google.com/scholar?q=${encodeURIComponent(`"${pub.title}"`)}`

// Keep initials attached to the surname (e.g. "A Shrivastava") so names never split across lines on phones.
const keepNamesTogether = (authors) => authors.replace(/\b([A-Z]{1,3}\*{0,2}) /g, '$1\u00a0')

function Citation({ pub }) {
  return (
    <div className='flex gap-3 md:gap-4'>
      <span className='w-7 md:w-8 shrink-0 text-right font-bold text-custom-red'>{pub.number}.</span>
      <div className='min-w-0 space-y-1 break-words'>
        <p className='font-bold text-gray-800'>
          <a href={scholarUrl(pub)} target='_blank' rel='noopener noreferrer' className='hover:text-custom-red hover:underline'>
            {pub.title}
          </a>
        </p>
        <p className='text-gray-700'>{keepNamesTogether(pub.authors)}</p>
        <p className='text-gray-500'>
          <i>{pub.journal}</i>
          {pub.volume ? <b> {pub.volume}</b> : null}
          {pub.pages ? `, ${pub.pages}` : null}
          {pub.note ? ` · ${pub.note}` : null}
          {pub.link ? (
            <>
              {' '}
              <a href={pub.link} target='_blank' rel='noopener noreferrer' className='inline-block py-2 -my-2 px-1 -mx-1 text-custom-red hover:underline'>
                [Link]
              </a>
            </>
          ) : null}
        </p>
      </div>
    </div>
  )
}

function PublicationComponent() {
  const renderHeader = () => (
    <div className='bg-[#f3f4f6] border-b border-gray-200'>
      <div className='xl:px-80 md:px-12 px-6 pt-10 pb-8 md:pt-16 md:pb-12'>
        <p className='text-xs md:text-sm font-sans font-semibold tracking-[0.18em] uppercase text-custom-red'>Research output</p>
        <h1 className='font-semibold text-4xl sm:text-5xl md:text-6xl text-gray-800 mt-3 mb-6 md:mb-7'>Publications</h1>
        <a
          href='https://scholar.google.com/citations?user=0nHQjzwAAAAJ&hl=en'
          target='_blank'
          rel='noopener noreferrer'
          className='inline-block bg-custom-red text-white font-sans font-semibold text-sm px-5 py-3 rounded-md hover:bg-red-900 transition-colors'
        >
          Google Scholar ↗
        </a>
      </div>
    </div>
  )

  const renderContent = () => (
    <div className='xl:px-80 md:px-12 px-6 py-6 font-sans'>
      {years.map((year) => (
        <section key={year} className='py-4'>
          <h2 className='text-2xl font-semibold text-custom-red border-b border-custom-red pb-1'>{year}</h2>
          <div className='md:pl-8 py-4 space-y-6 md:space-y-8'>
            {numbered
              .filter((pub) => pub.year === year)
              .map((pub) => (
                <Citation key={pub.number} pub={pub} />
              ))}
          </div>
        </section>
      ))}
    </div>
  )

  return (
    <div>
      {renderHeader()}
      {renderContent()}
    </div>
  )
}

export default PublicationComponent