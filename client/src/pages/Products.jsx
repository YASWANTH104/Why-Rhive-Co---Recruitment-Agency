import React, { useState } from 'react';
import ScrollAnimation from '../components/ScrollAnimation';

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const jobCategories = [
    { id: 'all', name: 'All Jobs', count: 24 },
    { id: 'frontend', name: 'Frontend', count: 8 },
    { id: 'backend', name: 'Backend', count: 6 },
    { id: 'fullstack', name: 'Full Stack', count: 5 },
    { id: 'devops', name: 'DevOps', count: 3 },
    { id: 'data', name: 'Data Science', count: 2 }
  ];

  const fakeJobs = [
    {
      id: 1,
      title: 'Senior Frontend Developer',
      company: 'TechCorp Solutions',
      location: 'San Francisco, CA',
      type: 'Full-time',
      salary: '$120k - $150k',
      category: 'frontend',
      experience: '5+ years',
      skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS'],
      description: 'We are looking for a Senior Frontend Developer to join our growing team. You will be responsible for building scalable, maintainable, and performant web applications.',
      postedDate: '2 days ago',
      logo: '🚀'
    },
    {
      id: 2,
      title: 'Backend Engineer',
      company: 'DataFlow Systems',
      location: 'New York, NY',
      type: 'Full-time',
      salary: '$110k - $140k',
      category: 'backend',
      experience: '3+ years',
      skills: ['Node.js', 'Python', 'PostgreSQL', 'AWS'],
      description: 'Join our backend team to build robust APIs and microservices. Experience with cloud platforms and database design is required.',
      postedDate: '1 day ago',
      logo: '⚡'
    },
    {
      id: 3,
      title: 'Full Stack Developer',
      company: 'InnovateTech',
      location: 'Remote',
      type: 'Contract',
      salary: '$80k - $100k',
      category: 'fullstack',
      experience: '4+ years',
      skills: ['React', 'Node.js', 'MongoDB', 'Docker'],
      description: 'We need a Full Stack Developer to work on our SaaS platform. Experience with modern web technologies and cloud deployment is essential.',
      postedDate: '3 days ago',
      logo: '💻'
    },
    {
      id: 4,
      title: 'DevOps Engineer',
      company: 'CloudScale Inc',
      location: 'Austin, TX',
      type: 'Full-time',
      salary: '$130k - $160k',
      category: 'devops',
      experience: '6+ years',
      skills: ['Kubernetes', 'Docker', 'AWS', 'Terraform'],
      description: 'Join our DevOps team to manage and scale our infrastructure. Experience with containerization and cloud platforms is required.',
      postedDate: '4 days ago',
      logo: '☁️'
    },
    {
      id: 5,
      title: 'Data Scientist',
      company: 'Analytics Pro',
      location: 'Boston, MA',
      type: 'Full-time',
      salary: '$140k - $170k',
      category: 'data',
      experience: '5+ years',
      skills: ['Python', 'R', 'Machine Learning', 'SQL'],
      description: 'We are seeking a Data Scientist to develop machine learning models and provide data-driven insights to our business teams.',
      postedDate: '5 days ago',
      logo: '📊'
    },
    {
      id: 6,
      title: 'React Developer',
      company: 'WebFlow Studios',
      location: 'Los Angeles, CA',
      type: 'Full-time',
      salary: '$90k - $120k',
      category: 'frontend',
      experience: '2+ years',
      skills: ['React', 'JavaScript', 'CSS3', 'Git'],
      description: 'Join our creative team to build beautiful and interactive web experiences. Experience with modern frontend frameworks is required.',
      postedDate: '1 week ago',
      logo: '🎨'
    }
  ];

  const filteredJobs = fakeJobs.filter(job => {
    const matchesCategory = selectedCategory === 'all' || job.category === selectedCategory;
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleApply = (job) => {
    // In a real app, this would open an application form
    alert(`Application submitted for ${job.title} at ${job.company}!`);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="w-full px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-32 items-center justify-between">
            
            {/* Left Side - Text Content */}
            <ScrollAnimation direction="left" delay={0.1}>
              <div className="flex-1 space-y-8 text-center lg:text-left">
                <h1 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 leading-tight">
                  Hire tech talent 10x faster with our Interview as a Service Platform
                </h1>
                <p className="text-base md:text-lg lg:text-xl text-gray-600 leading-relaxed">
                  Technical Interview outsourcing platform that conducts interviews on your behalf, enabling your team to focus on candidates that meet your company standards.
                </p>
                <button className="bg-black text-white px-6 md:px-8 py-3 md:py-4 rounded-xl font-semibold text-sm md:text-base hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 flex items-center space-x-2 mx-auto lg:mx-0">
                  <span>Get Started</span>
                  <svg className="w-4 md:w-5 h-4 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </div>
            </ScrollAnimation>

            {/* Right Side - Platform UI Screenshot */}
            <ScrollAnimation direction="right" delay={0.2}>
              <div className="flex-1 relative w-full flex justify-center">
                {/* Main Platform UI */}
                <div className="bg-white rounded-2xl shadow-2xl p-4 md:p-6 border border-gray-200">
                  {/* Header with Logo */}
                  <div className="flex items-center justify-between mb-4 md:mb-6">
                    <div className="text-lg md:text-xl font-bold text-blue-600">intervu</div>
                    <div className="w-6 md:w-8 h-6 md:h-8 bg-gray-100 rounded-full"></div>
                  </div>

                  {/* Navigation Sidebar */}
                  <div className="flex space-x-3 md:space-x-6 mb-4 md:mb-6">
                    <div className="flex flex-col items-center space-y-1 md:space-y-2">
                      <div className="w-8 md:w-10 h-8 md:h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                        <svg className="w-4 md:w-5 h-4 md:h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <span className="text-xs text-gray-600 text-center">Interviews</span>
                    </div>

                    <div className="flex flex-col items-center space-y-1 md:space-y-2">
                      <div className="w-8 md:w-10 h-8 md:h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                        <svg className="w-4 md:w-5 h-4 md:h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      </div>
                      <span className="text-xs text-gray-600 text-center">Home assignments</span>
                    </div>

                    <div className="flex flex-col items-center space-y-1 md:space-y-2">
                      <div className="w-8 md:w-10 h-8 md:h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                        <svg className="w-4 md:w-5 h-4 md:h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                      </div>
                      <span className="text-xs font-medium text-gray-600 text-center">On demand</span>
                    </div>

                    <div className="flex flex-col items-center space-y-1 md:space-y-2">
                      <div className="w-8 md:w-10 h-8 md:h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                        <svg className="w-4 md:w-5 h-4 md:h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c0-.3-.186-.586-.47-.696a.75.75 0 00-.75.122L4.5 11.5l2.5 2.5 2.5-2.5L8.228 9z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12V8H6a2 2 0 00-2 2v4m16 0v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 12H4" />
                        </svg>
                      </div>
                      <span className="text-xs text-gray-600 text-center">Question bank</span>
                    </div>

                    <div className="flex flex-col items-center space-y-1 md:space-y-2">
                      <div className="w-8 md:w-10 h-8 md:h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                        <svg className="w-4 md:w-5 h-4 md:h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                      </div>
                      <span className="text-xs text-gray-600 text-center">My team</span>
                    </div>
                  </div>

                  {/* Main Content Area */}
                  <div className="bg-gray-50 rounded-xl p-4 md:p-6">
                    <h3 className="text-sm md:text-base font-semibold text-gray-900 mb-3 md:mb-4">On demand</h3>
                    
                    {/* Request Interview Button */}
                    <button className="w-full bg-blue-600 text-white py-2 md:py-3 px-3 md:px-4 rounded-lg font-medium mb-4 md:mb-6 hover:bg-blue-700 transition-colors text-xs md:text-sm">
                      Request Interview
                    </button>

                    {/* Interview Status List */}
                    <div className="space-y-3 md:space-y-4">
                      <div className="flex justify-between items-center py-2 border-b border-gray-200">
                        <span className="text-xs font-medium text-gray-900">Senior software engineer</span>
                        <span className="text-xs text-gray-500">No interview requested</span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b border-gray-200">
                        <span className="text-xs font-medium text-gray-900">Backend developer</span>
                        <span className="text-xs text-green-600 font-medium">35 interviews done</span>
                      </div>
                      <div className="flex justify-between items-center py-2">
                        <span className="text-xs font-medium text-gray-900">Senior software engineer</span>
                        <span className="text-xs text-gray-500">No interview requested</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Testimonial Card */}
                <div className="absolute -bottom-4 md:-bottom-6 -left-4 md:-left-6 bg-white rounded-xl shadow-lg p-3 md:p-4 max-w-xs">
                  <div className="flex items-start space-x-2 md:space-x-3">
                    <div className="w-6 md:w-8 h-6 md:h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-3 md:w-4 h-3 md:h-4 text-red-600" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs text-gray-700 leading-relaxed">
                        85% of our customers say we have matched or surpassed their hiring bar
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </div>

      {/* Job Postings Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <ScrollAnimation direction="up" delay={0.1}>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Open Positions
              </h2>
              <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
                Join our team and help us build the future of technical interviewing. Find the perfect role that matches your skills and career goals.
              </p>
            </div>
          </ScrollAnimation>

          {/* Search and Filters */}
          <div className="mb-8">
            <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
              {/* Search Bar */}
              <div className="flex-1">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search jobs, companies, or skills..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <svg className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>

              {/* Category Filter */}
              <div className="lg:w-64">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {jobCategories.map(category => (
                    <option key={category.id} value={category.id}>
                      {category.name} ({category.count})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Job Listings */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredJobs.map((job) => (
              <ScrollAnimation key={job.id} direction="up" delay={job.id * 0.1}>
                <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200 overflow-hidden">
                  {/* Job Header */}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="text-2xl">{job.logo}</div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-1">
                            {job.title}
                          </h3>
                          <p className="text-gray-600 font-medium">{job.company}</p>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        job.type === 'Full-time' ? 'bg-green-100 text-green-800' :
                        job.type === 'Contract' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {job.type}
                      </span>
                    </div>

                    {/* Job Details */}
                    <div className="space-y-3 mb-4">
                      <div className="flex items-center text-sm text-gray-600">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {job.location}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {job.experience}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                        </svg>
                        {job.salary}
                      </div>
                    </div>

                    {/* Skills */}
                    <div className="mb-4">
                      <div className="flex flex-wrap gap-2">
                        {job.skills.slice(0, 3).map((skill, index) => (
                          <span key={index} className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-md">
                            {skill}
                          </span>
                        ))}
                        {job.skills.length > 3 && (
                          <span className="px-2 py-1 bg-gray-50 text-gray-600 text-xs rounded-md">
                            +{job.skills.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                      {job.description}
                    </p>

                    {/* Job Footer */}
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">{job.postedDate}</span>
                      <button
                        onClick={() => handleApply(job)}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors duration-200"
                      >
                        Apply Now
                      </button>
                    </div>
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>

          {/* No Results */}
          {filteredJobs.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-medium text-gray-900 mb-2">No jobs found</h3>
              <p className="text-gray-600">Try adjusting your search criteria or browse all available positions.</p>
            </div>
          )}

          {/* Load More Button */}
          {filteredJobs.length > 0 && (
            <div className="text-center mt-8">
              <button className="bg-gray-100 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors duration-200">
                Load More Jobs
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
