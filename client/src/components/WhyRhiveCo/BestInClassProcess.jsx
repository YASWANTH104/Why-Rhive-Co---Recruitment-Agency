import { useState, useEffect } from 'react';

const processOptions = [
    {
      key: 'evaluation',
      label: 'Evaluation',
      icon: (
        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
      ),
      heading: 'Evaluation',
      desc: 'Our rubric-based approach deeply evaluates candidates, ensuring they meet the specific job requirements.',
      img: 'https://cdn.prod.website-files.com/608e9cc36cbcc089f0998643/6751a7b6809a4953cdc53e6d_kn%201.png',
    },
    {
      key: 'screening',
      label: 'Screening',
      icon: (
        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><path strokeLinecap="round" strokeLinejoin="round" d="M8 12l2 2 4-4" /></svg>
      ),
      heading: 'Screening',
      desc: 'Our screening process is entirely interview-based. Candidates are evaluated by experienced professionals, ensuring reliable and relevant insights.',
      img: 'https://cdn.prod.website-files.com/608e9cc36cbcc089f0998643/67519e70ca91b0d52eba208d_Group%20290199.png',
    },
    {
      key: 'structured',
      label: 'Structured Interviewing',
      icon: (
        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2" /><path strokeLinecap="round" strokeLinejoin="round" d="M8 9h8M8 13h6" /></svg>
      ),
      heading: 'Structured interviewing',
      desc: 'We conduct rubric-based interviews, assessing candidates on essential skills and sub-skills required for the job.',
      img: 'https://cdn.prod.website-files.com/608e9cc36cbcc089f0998643/67519e5efb61e56d39d3719d_Group%20290193.png',
    },
    {
      key: 'assessment',
      label: 'Assessment',
      icon: (
        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2" /><path strokeLinecap="round" strokeLinejoin="round" d="M9 9h6v6H9z" /></svg>
      ),
      heading: 'Assessment',
      desc: 'Our proctored platform leverages collaborative IDEs and whiteboards, supporting 30+ programming languages to streamline live coding interviews.',
      img: 'https://cdn.prod.website-files.com/608e9cc36cbcc089f0998643/67519e65a88422dd88f5bca9_Frame%201272637453.png',
    },
  ];
const BestInClassProcess = () => {
    const [processIdx, setProcessIdx] = useState(2); // default to 'Structured Interviewing'
    useEffect(() => {
      const interval = setInterval(() => {
        setProcessIdx(idx => (idx + 1) % processOptions.length);
      }, 3500);
      return () => clearInterval(interval);
    }, []);
return (
    <div className="flex flex-col items-center mt-2">
          <span className="bg-blue-700 text-white px-5 py-2 rounded-full text-base font-medium flex items-center mb-4">
            {/* Custom network/hub SVG icon */}
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 mr-2 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" fill="white" />
              <circle cx="12" cy="3" r="2" stroke="currentColor" strokeWidth="2" fill="white" />
              <circle cx="12" cy="21" r="2" stroke="currentColor" strokeWidth="2" fill="white" />
              <circle cx="3" cy="12" r="2" stroke="currentColor" strokeWidth="2" fill="white" />
              <circle cx="21" cy="12" r="2" stroke="currentColor" strokeWidth="2" fill="white" />
              <line x1="12" y1="5" x2="12" y2="9" stroke="currentColor" strokeWidth="2" />
              <line x1="12" y1="15" x2="12" y2="19" stroke="currentColor" strokeWidth="2" />
              <line x1="5" y1="12" x2="9" y2="12" stroke="currentColor" strokeWidth="2" />
              <line x1="15" y1="12" x2="19" y2="12" stroke="currentColor" strokeWidth="2" />
            </svg>
            Best in class process
          </span>
          <h3 className="text-3xl md:text-5xl font-light text-center leading-tight my-6">
            Get an <span className="font-bold">all-in-one</span> solution<br />
            for all your <span className="font-bold">hiring</span> problems
          </h3>
          {/* Process Options Section */}
          <section className="flex flex-col items-center justify-center py-12 bg-white">
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          {processOptions.map((opt, idx) => (
            <button
              key={opt.key}
              onClick={() => setProcessIdx(idx)}
              className={`flex items-center px-6 py-2 rounded-full border shadow-sm text-base font-medium transition-all duration-200 focus:outline-none ${processIdx === idx ? 'bg-black text-white border-black shadow-lg' : 'bg-white text-gray-800 border-gray-200 hover:bg-gray-100'}`}
              style={{ minWidth: 180 }}
            >
              {opt.icon}
              {opt.label}
            </button>
          ))}
        </div>
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 w-full max-w-4xl">
          <img src={processOptions[processIdx].img} alt={processOptions[processIdx].heading} className="w-full md:w-[32rem] h-64 md:h-80 object-contain rounded-xl shadow mb-6 md:mb-0" />
          <div className="md:w-1/2 text-center md:text-left">
            <h4 className="text-2xl md:text-3xl font-bold mb-4 font-sans">{processOptions[processIdx].heading}</h4>
            <p className="text-gray-700 text-lg font-sans">
              {processOptions[processIdx].desc}
            </p>
          </div>
        </div>
      </section>
        </div>)
}

export default BestInClassProcess;