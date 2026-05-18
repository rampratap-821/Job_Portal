import React from 'react';

const JobDescription = () => {
  // Custom Bullet Point Component
  const ListItem = ({ children }) => (
    <li className="flex items-start mb-2 text-gray-600 text-sm">
      <span className="text-red-500 mr-2 mt-1">▶</span>
      <span>{children}</span>
    </li>
  );

  // Custom Heading Component with Underline
  const SectionHeading = ({ title }) => (
    <div className="mb-4">
      <h2 className="text-blue-900 font-bold text-sm tracking-wider uppercase">
        {title}
      </h2>
      <div className="w-8 h-[2px] bg-cyan-400 mt-1"></div>
    </div>
  );

  return (
    <div className="w-full p-8 bg-white font-sans text-gray-800 border border-gray-100 shadow-sm">
      
      {/* Description Section */}
      <section className="mb-8">
        <SectionHeading title="DESCRIPTION" />
        <p className="text-sm leading-relaxed text-gray-600">
          Google is and always will be an engineering company. We hire people with a broad set of technical skills who are ready to tackle some of technology's greatest challenges and make an impact on millions, if not billions, of users. At Google, engineers not only revolutionize search, they routinely work on massive scalability and storage solutions, large-scale applications and rely on new platforms for developers around the world.
        </p>
      </section>

      {/* Responsibilities Section */}
      <section className="mb-8">
        <SectionHeading title="RESPONSIBILITIES" />
        <p className="text-sm italic text-gray-500 mb-4">
          Curabitur non nulla sit amet nisl tempus convallis quis ac lectus. Mauris blandit aliquet elit, eget tincidunt nibh pulvinar a.
        </p>
        <ul className="space-y-1">
          <ListItem>Build next-generation web applications with a focus on the client side.</ListItem>
          <ListItem>Redesign UIs, implement new UIs, and debug Java as necessary.</ListItem>
          <ListItem>Explore and design dynamic and compelling consumer experiences.</ListItem>
          <ListItem>Design and build scalable frameworks for web applications.</ListItem>
        </ul>
      </section>

      {/* Minimum Qualifications */}
      <section className="mb-8">
        <SectionHeading title="MINIMUM QUALIFICATIONS" />
        <ul className="space-y-1">
          <ListItem>BA/BS degree in a technical field or equivalent practical experience.</ListItem>
          <ListItem>2 years of relevant work experience in software development.</ListItem>
          <ListItem>Programming experience in C, C++, or Java.</ListItem>
          <ListItem>Experience with AJAX, HTML, and CSS.</ListItem>
        </ul>
      </section>

      {/* How to Apply */}
      <section className="mb-8">
        <SectionHeading title="HOW TO APPLY" />
        <p className="text-sm leading-relaxed text-gray-600">
          Praesent sapien massa, convallis a pellentesque nec, egestas non nisi. Curabitur aliquet quam id dui posuere blandit.
        </p>
      </section>

      {/* Video Section */}
      <section className="mb-8">
        <SectionHeading title="VIDEO" />
        <div className="relative aspect-video rounded-lg overflow-hidden bg-black group cursor-pointer shadow-lg">
          <img 
            src="https://img.youtube.com/vi/kLInT4O3m5o/maxresdefault.jpg" 
            alt="Video Thumbnail" 
            className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
          />
          {/* Play Button Overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-red-600 p-3 rounded-xl shadow-2xl">
              <svg className="w-8 h-8 text-white fill-current" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
          {/* Bottom YouTube Style Label */}
          <div className="absolute bottom-4 left-4 flex items-center bg-black/60 px-3 py-1 rounded-sm">
             <span className="text-[10px] text-white font-bold tracking-tighter">Watch on YouTube</span>
          </div>
        </div>
      </section>

      {/* Location */}
      <section>
        <SectionHeading title="LOCATION" />
      </section>
      
    </div>
  );
};

export default JobDescription;
