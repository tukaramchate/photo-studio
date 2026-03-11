import React from 'react'
import useReveal from '../hooks/useReveal'
import useAnimatedCounter from '../hooks/useAnimatedCounter'
import aboutStoryImg from '../assets/images/studio/about-story.jpg'
import alexImg from '../assets/images/team/alex.jpg'
import mayaImg from '../assets/images/team/maya.jpg'
import jamesImg from '../assets/images/team/james.jpg'

const team = [
  {
    name: 'Alex Rivera',
    role: 'Lead Photographer & Founder',
    bio: 'With 12 years behind the lens, Alex brings a cinematic eye and deep understanding of light to every project.',
    img: alexImg,
  },
  {
    name: 'Maya Thompson',
    role: 'Portrait Specialist',
    bio: "Maya's portraits are known for their authenticity and warmth. She specializes in individual and family sessions.",
    img: mayaImg,
  },
  {
    name: 'James Okonkwo',
    role: 'Event & Wedding Photographer',
    bio: 'James captures the energy and emotion of live events, from intimate weddings to large-scale celebrations.',
    img: jamesImg,
  },
]

const awards = [
  'International Photography Awards — Gold 2024',
  'Wedding Photographer of the Year — Silver 2023',
  'Creative Portrait Series — Featured in Aperture Magazine',
  'Best Commercial Campaign — Ad Photography Society 2022',
]

const testimonials = [
  {
    name: 'Emily Parker',
    role: 'Bride',
    text: 'Every photo from our wedding makes us relive the emotions of that day. LensCraft truly captured magic.',
  },
  {
    name: 'Marcus Lee',
    role: 'CEO, NovaBrand',
    text: 'Our brand imagery improved dramatically after working with the team. Professional, creative, and reliable.',
  },
]

function About() {
  const storyRef = useReveal()
  const teamHeaderRef = useReveal()
  const teamGridRef = useReveal()
  const awardsHeaderRef = useReveal()
  const awardsListRef = useReveal()
  const testimonialsHeaderRef = useReveal()
  const testimonialsGridRef = useReveal()

  const [yearsRef, yearsCount] = useAnimatedCounter(10)
  const [projectsRef, projectsCount] = useAnimatedCounter(2000)
  const [awardsRef, awardsTotal] = useAnimatedCounter(50)
  const [satisfactionRef, satisfactionCount] = useAnimatedCounter(98)

  return (
    <main>
      {/* Story section */}
      <section className='mx-auto max-w-7xl px-6 py-16 lg:px-8'>
        <div ref={storyRef} className='reveal reveal-fade-up grid gap-14 lg:grid-cols-2 lg:items-center'>
          <div className='space-y-6'>
            <p className='text-xs font-semibold uppercase tracking-[0.5em] text-amber-400/80'>
              Our Story
            </p>
            <h1 className='text-4xl leading-tight text-white sm:text-5xl lg:text-6xl'>
              A Decade of <span className='italic'>Storytelling</span>
            </h1>
            <p className='text-lg leading-8 text-white/50 sm:text-xl sm:leading-9'>
              LensCraft was founded in 2015 with a simple belief: photography should do
              more than document — it should move people. What started as a solo project
              has grown into an award-winning studio known for portraits, weddings, and
              commercial imagery that feels cinematic and authentic.
            </p>
            <p className='leading-7 text-white/40'>
              Our studio in New York serves clients worldwide. We work with natural light,
              modern editing techniques, and a deep respect for every person who stands in
              front of our camera.
            </p>
          </div>

          {/* Story image */}
          <div className='relative aspect-[4/5] overflow-hidden rounded-3xl'>
            <img src={aboutStoryImg} alt='LensCraft Studio' loading='lazy' className='h-full w-full object-cover' />
            <div className='absolute inset-0 bg-gradient-to-t from-neutral-950/30 to-transparent' />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className='border-y border-white/10 bg-white/[0.02]'>
        <div className='mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-14 sm:grid-cols-4 lg:px-8'>
          <div className='text-center' ref={yearsRef}>
            <p className='text-3xl font-semibold text-amber-400 sm:text-4xl'>{yearsCount}+</p>
            <p className='mt-2 text-sm text-white/40'>Years Experience</p>
          </div>
          <div className='text-center' ref={projectsRef}>
            <p className='text-3xl font-semibold text-amber-400 sm:text-4xl'>{projectsCount.toLocaleString()}+</p>
            <p className='mt-2 text-sm text-white/40'>Projects Completed</p>
          </div>
          <div className='text-center' ref={awardsRef}>
            <p className='text-3xl font-semibold text-amber-400 sm:text-4xl'>{awardsTotal}+</p>
            <p className='mt-2 text-sm text-white/40'>Awards Won</p>
          </div>
          <div className='text-center' ref={satisfactionRef}>
            <p className='text-3xl font-semibold text-amber-400 sm:text-4xl'>{satisfactionCount}%</p>
            <p className='mt-2 text-sm text-white/40'>Client Satisfaction</p>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className='mx-auto max-w-7xl px-6 py-24 lg:px-8'>
        <div ref={teamHeaderRef} className='reveal reveal-fade-up mb-14 max-w-xl'>
          <p className='text-xs font-semibold uppercase tracking-[0.5em] text-amber-400/80'>
            The Team
          </p>
          <h2 className='mt-4 text-4xl text-white sm:text-5xl lg:text-6xl'>
            Meet Our <span className='italic'>Photographers</span>
          </h2>
        </div>

        <div ref={teamGridRef} className='reveal reveal-fade-up stagger-children grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
          {team.map((member) => (
            <article
              key={member.name}
              className='group card-hover rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition-colors duration-300 hover:border-amber-400/30'
            >
              {/* Team member photo */}
              <div className='mb-5 h-16 w-16 overflow-hidden rounded-full'>
                <img src={member.img} alt={member.name} loading='lazy' className='h-full w-full object-cover' />
              </div>
              <h3 className='text-lg font-medium text-white'>{member.name}</h3>
              <p className='text-sm text-amber-400/70'>{member.role}</p>
              <p className='mt-3 leading-7 text-white/50'>{member.bio}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Awards */}
      <section className='relative overflow-hidden bg-neutral-950 py-24'>
        <div className='absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_left,_rgba(180,130,50,0.06),_transparent_50%)]' />
        <div className='mx-auto max-w-7xl px-6 lg:px-8'>
          <div ref={awardsHeaderRef} className='reveal reveal-fade-up mb-14 max-w-xl'>
            <p className='text-xs font-semibold uppercase tracking-[0.5em] text-amber-400/80'>
              Recognition
            </p>
            <h2 className='mt-4 text-4xl text-white sm:text-5xl lg:text-6xl'>
              Awards & <span className='italic'>Features</span>
            </h2>
          </div>
          <ul ref={awardsListRef} className='reveal reveal-fade-up stagger-children space-y-4'>
            {awards.map((award) => (
              <li
                key={award}
                className='flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.02] px-6 py-4 text-white/60'
              >
                <svg className='h-5 w-5 shrink-0 text-amber-400' fill='currentColor' viewBox='0 0 20 20'>
                  <path d='M10 1l2.39 6.518H19.1l-5.356 3.964 2.39 6.518L10 14.036 3.866 18l2.39-6.518L.9 7.518h6.71z' />
                </svg>
                {award}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Testimonials */}
      <section className='mx-auto max-w-7xl px-6 py-24 lg:px-8'>
        <div ref={testimonialsHeaderRef} className='reveal reveal-fade-up mb-14 max-w-xl'>
          <p className='text-xs font-semibold uppercase tracking-[0.5em] text-amber-400/80'>
            Client Words
          </p>
          <h2 className='mt-4 text-4xl text-white sm:text-5xl lg:text-6xl'>
            Trusted by <span className='italic'>Clients</span>
          </h2>
        </div>
        <div ref={testimonialsGridRef} className='reveal reveal-fade-up stagger-children grid gap-6 md:grid-cols-2'>
          {testimonials.map((t) => (
            <article
              key={t.name}
              className='rounded-2xl border border-white/10 bg-white/[0.03] p-8'
            >
              <div className='mb-4 flex gap-1 text-amber-400'>
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className='h-4 w-4' fill='currentColor' viewBox='0 0 20 20'>
                    <path d='M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z' />
                  </svg>
                ))}
              </div>
              <p className='leading-7 text-white/60'>&ldquo;{t.text}&rdquo;</p>
              <div className='mt-6 border-t border-white/10 pt-4'>
                <p className='font-medium text-white'>{t.name}</p>
                <p className='text-sm text-white/40'>{t.role}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default About