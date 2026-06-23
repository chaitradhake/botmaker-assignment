import React, { useState } from 'react';
import { Button } from '../components/Button';
import { useToast } from '../components/Toast';

interface FormState {
  name: string;
  location: string;
  enroll: string;
}

interface FormErrors {
  name?: string;
  location?: string;
  enroll?: string;
}

export const JoinEcosystem: React.FC = () => {
  const { showToast } = useToast();
  const [loadingForm, setLoadingForm] = useState<string | null>(null);

  // Separate states for the 3 forms
  const [judgeForm, setJudgeForm] = useState<FormState>({ name: '', location: '', enroll: '' });
  const [volunteerForm, setVolunteerForm] = useState<FormState>({ name: '', location: '', enroll: '' });
  const [memberForm, setMemberForm] = useState<FormState>({ name: '', location: '', enroll: '' });

  const [judgeErrors, setJudgeErrors] = useState<FormErrors>({});
  const [volunteerErrors, setVolunteerErrors] = useState<FormErrors>({});
  const [memberErrors, setMemberErrors] = useState<FormErrors>({});

  const validate = (values: FormState): FormErrors => {
    const errors: FormErrors = {};
    if (!values.name.trim()) errors.name = 'Name is required';
    if (!values.location.trim()) errors.location = 'Location is required';
    if (!values.enroll.trim()) errors.enroll = 'Enrollment option is required';
    return errors;
  };

  const handleFormSubmit = async (
    e: React.FormEvent,
    formType: 'judge' | 'volunteer' | 'member',
    values: FormState,
    setValues: React.Dispatch<React.SetStateAction<FormState>>,
    setErrors: React.Dispatch<React.SetStateAction<FormErrors>>
  ) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      showToast('Please correct validation errors first.', 'error');
      return;
    }

    setErrors({});
    setLoadingForm(formType);

    // Simulate API request latency
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setLoadingForm(null);
    showToast(`Successfully registered as a ${formType === 'judge' ? 'Judge' : formType === 'volunteer' ? 'Volunteer' : 'Community Member'}! (Demo Mode)`, 'success');
    
    // Reset form
    setValues({ name: '', location: '', enroll: '' });
  };

  return (
    <section id="community" className="relative py-24 bg-bg-dark border-b border-white/5">
      {/* Visual glowing ellipse background */}
      <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-brand-red/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Block */}
        <div className="text-center mb-16">
          <h2 className="font-orbitron font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white tracking-widest text-glow uppercase">
            JOIN THE ECOSYSTEM
          </h2>
          <div className="h-1 w-24 bg-brand-red mt-4 mx-auto rounded-full" />
        </div>

        {/* 3 Signup Forms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* COLUMN 1: BECOME A JUDGE */}
          <div className="bg-white/[0.03] border border-white/10 hover:border-brand-red/25 rounded-2xl p-8 flex flex-col justify-between transition-all duration-300 shadow-2xl">
            <div className="w-full">
              <h3 className="font-orbitron font-bold text-lg sm:text-xl text-white tracking-widest uppercase mb-6 text-left border-b border-white/5 pb-4">
                BECOME A JUDGE
              </h3>
              
              <form onSubmit={(e) => handleFormSubmit(e, 'judge', judgeForm, setJudgeForm, setJudgeErrors)} className="flex flex-col gap-4 text-left">
                {/* Name */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="judge-name" className="text-xs font-semibold text-white/50 tracking-wider font-orbitron uppercase">Name</label>
                  <input
                    id="judge-name"
                    type="text"
                    placeholder="Enter your name"
                    value={judgeForm.name}
                    onChange={(e) => setJudgeForm({ ...judgeForm, name: e.target.value })}
                    className={`w-full bg-bg-dark border rounded-lg px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:ring-1 focus:ring-brand-red transition-all ${
                      judgeErrors.name ? 'border-brand-red' : 'border-white/10 focus:border-brand-red'
                    }`}
                  />
                  {judgeErrors.name && <span className="text-brand-red text-xs mt-1 font-medium">{judgeErrors.name}</span>}
                </div>

                {/* Location */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="judge-location" className="text-xs font-semibold text-white/50 tracking-wider font-orbitron uppercase">Location</label>
                  <input
                    id="judge-location"
                    type="text"
                    placeholder="e.g. Bengaluru, IN"
                    value={judgeForm.location}
                    onChange={(e) => setJudgeForm({ ...judgeForm, location: e.target.value })}
                    className={`w-full bg-bg-dark border rounded-lg px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:ring-1 focus:ring-brand-red transition-all ${
                      judgeErrors.location ? 'border-brand-red' : 'border-white/10 focus:border-brand-red'
                    }`}
                  />
                  {judgeErrors.location && <span className="text-brand-red text-xs mt-1 font-medium">{judgeErrors.location}</span>}
                </div>

                {/* Enroll */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="judge-enroll" className="text-xs font-semibold text-white/50 tracking-wider font-orbitron uppercase">Enroll Option</label>
                  <select
                    id="judge-enroll"
                    value={judgeForm.enroll}
                    onChange={(e) => setJudgeForm({ ...judgeForm, enroll: e.target.value })}
                    className={`w-full bg-bg-dark border rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-brand-red transition-all cursor-pointer ${
                      judgeForm.enroll === '' ? 'text-white/20' : 'text-white'
                    } ${judgeErrors.enroll ? 'border-brand-red' : 'border-white/10 focus:border-brand-red'}`}
                  >
                    <option value="" disabled className="text-white/20">Select experience level</option>
                    <option value="Pro Arena Coach" className="text-white bg-bg-card">Pro Arena Coach (3+ Years)</option>
                    <option value="Academician" className="text-white bg-bg-card">Academician / Professor</option>
                    <option value="Industry Professional" className="text-white bg-bg-card">Industry R&D Professional</option>
                  </select>
                  {judgeErrors.enroll && <span className="text-brand-red text-xs mt-1 font-medium">{judgeErrors.enroll}</span>}
                </div>

                <Button variant="red" type="submit" className="mt-4 py-3 font-orbitron text-glow" disabled={loadingForm !== null}>
                  {loadingForm === 'judge' ? 'SIGNING UP...' : 'SIGN UP'}
                </Button>
              </form>
            </div>
          </div>

          {/* COLUMN 2: VOLUNTEER */}
          <div className="bg-white/[0.03] border border-white/10 hover:border-brand-red/25 rounded-2xl p-8 flex flex-col justify-between transition-all duration-300 shadow-2xl">
            <div className="w-full">
              <h3 className="font-orbitron font-bold text-lg sm:text-xl text-white tracking-widest uppercase mb-6 text-left border-b border-white/5 pb-4">
                VOLUNTEER
              </h3>
              
              <form onSubmit={(e) => handleFormSubmit(e, 'volunteer', volunteerForm, setVolunteerForm, setVolunteerErrors)} className="flex flex-col gap-4 text-left">
                {/* Name */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="volunteer-name" className="text-xs font-semibold text-white/50 tracking-wider font-orbitron uppercase">Name</label>
                  <input
                    id="volunteer-name"
                    type="text"
                    placeholder="Enter your name"
                    value={volunteerForm.name}
                    onChange={(e) => setVolunteerForm({ ...volunteerForm, name: e.target.value })}
                    className={`w-full bg-bg-dark border rounded-lg px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:ring-1 focus:ring-brand-red transition-all ${
                      volunteerErrors.name ? 'border-brand-red' : 'border-white/10 focus:border-brand-red'
                    }`}
                  />
                  {volunteerErrors.name && <span className="text-brand-red text-xs mt-1 font-medium">{volunteerErrors.name}</span>}
                </div>

                {/* Location */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="volunteer-location" className="text-xs font-semibold text-white/50 tracking-wider font-orbitron uppercase">Location</label>
                  <input
                    id="volunteer-location"
                    type="text"
                    placeholder="e.g. Mumbai, IN"
                    value={volunteerForm.location}
                    onChange={(e) => setVolunteerForm({ ...volunteerForm, location: e.target.value })}
                    className={`w-full bg-bg-dark border rounded-lg px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:ring-1 focus:ring-brand-red transition-all ${
                      volunteerErrors.location ? 'border-brand-red' : 'border-white/10 focus:border-brand-red'
                    }`}
                  />
                  {volunteerErrors.location && <span className="text-brand-red text-xs mt-1 font-medium">{volunteerErrors.location}</span>}
                </div>

                {/* Enroll */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="volunteer-enroll" className="text-xs font-semibold text-white/50 tracking-wider font-orbitron uppercase">Specialty Area</label>
                  <select
                    id="volunteer-enroll"
                    value={volunteerForm.enroll}
                    onChange={(e) => setVolunteerForm({ ...volunteerForm, enroll: e.target.value })}
                    className={`w-full bg-bg-dark border rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-brand-red transition-all cursor-pointer ${
                      volunteerForm.enroll === '' ? 'text-white/20' : 'text-white'
                    } ${volunteerErrors.enroll ? 'border-brand-red' : 'border-white/10 focus:border-brand-red'}`}
                  >
                    <option value="" disabled className="text-white/20">Select field of interest</option>
                    <option value="Arena Setup & Ops" className="text-white bg-bg-card">Arena Setup & Operations</option>
                    <option value="Event Moderation" className="text-white bg-bg-card">Event Moderation / Hosting</option>
                    <option value="Tech Support / Safety" className="text-white bg-bg-card">Tech Support & safety</option>
                  </select>
                  {volunteerErrors.enroll && <span className="text-brand-red text-xs mt-1 font-medium">{volunteerErrors.enroll}</span>}
                </div>

                <Button variant="red" type="submit" className="mt-4 py-3 font-orbitron text-glow" disabled={loadingForm !== null}>
                  {loadingForm === 'volunteer' ? 'SIGNING UP...' : 'SIGN UP'}
                </Button>
              </form>
            </div>
          </div>

          {/* COLUMN 3: COMMUNITY MEMBER */}
          <div className="bg-white/[0.03] border border-white/10 hover:border-brand-red/25 rounded-2xl p-8 flex flex-col justify-between transition-all duration-300 shadow-2xl">
            <div className="w-full">
              <h3 className="font-orbitron font-bold text-lg sm:text-xl text-white tracking-widest uppercase mb-6 text-left border-b border-white/5 pb-4">
                COMMUNITY MEMBER
              </h3>
              
              <form onSubmit={(e) => handleFormSubmit(e, 'member', memberForm, setMemberForm, setMemberErrors)} className="flex flex-col gap-4 text-left">
                {/* Name */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="member-name" className="text-xs font-semibold text-white/50 tracking-wider font-orbitron uppercase">Name</label>
                  <input
                    id="member-name"
                    type="text"
                    placeholder="Enter your name"
                    value={memberForm.name}
                    onChange={(e) => setMemberForm({ ...memberForm, name: e.target.value })}
                    className={`w-full bg-bg-dark border rounded-lg px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:ring-1 focus:ring-brand-red transition-all ${
                      memberErrors.name ? 'border-brand-red' : 'border-white/10 focus:border-brand-red'
                    }`}
                  />
                  {memberErrors.name && <span className="text-brand-red text-xs mt-1 font-medium">{memberErrors.name}</span>}
                </div>

                {/* Location */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="member-location" className="text-xs font-semibold text-white/50 tracking-wider font-orbitron uppercase">Location</label>
                  <input
                    id="member-location"
                    type="text"
                    placeholder="e.g. Delhi, IN"
                    value={memberForm.location}
                    onChange={(e) => setMemberForm({ ...memberForm, location: e.target.value })}
                    className={`w-full bg-bg-dark border rounded-lg px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:ring-1 focus:ring-brand-red transition-all ${
                      memberErrors.location ? 'border-brand-red' : 'border-white/10 focus:border-brand-red'
                    }`}
                  />
                  {memberErrors.location && <span className="text-brand-red text-xs mt-1 font-medium">{memberErrors.location}</span>}
                </div>

                {/* Enroll */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="member-enroll" className="text-xs font-semibold text-white/50 tracking-wider font-orbitron uppercase">Enroll Option</label>
                  <select
                    id="member-enroll"
                    value={memberForm.enroll}
                    onChange={(e) => setMemberForm({ ...memberForm, enroll: e.target.value })}
                    className={`w-full bg-bg-dark border rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-brand-red transition-all cursor-pointer ${
                      memberForm.enroll === '' ? 'text-white/20' : 'text-white'
                    } ${memberErrors.enroll ? 'border-brand-red' : 'border-white/10 focus:border-brand-red'}`}
                  >
                    <option value="" disabled className="text-white/20">Select your current status</option>
                    <option value="Student Eng" className="text-white bg-bg-card">Student Engineer</option>
                    <option value="Hobbyist" className="text-white bg-bg-card">Robotics Hobbyist</option>
                    <option value="Spectator" className="text-white bg-bg-card">Ecosystem Spectator / Fan</option>
                  </select>
                  {memberErrors.enroll && <span className="text-brand-red text-xs mt-1 font-medium">{memberErrors.enroll}</span>}
                </div>

                <Button variant="red" type="submit" className="mt-4 py-3 font-orbitron text-glow" disabled={loadingForm !== null}>
                  {loadingForm === 'member' ? 'SIGNING UP...' : 'SIGN UP'}
                </Button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
