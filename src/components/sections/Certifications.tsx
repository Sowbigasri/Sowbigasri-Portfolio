'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Award, ExternalLink, X } from 'lucide-react';

const certifications = [
  {
    id: 1,
    name: 'AWS Certified Solutions Architect',
    issuer: 'Amazon Web Services',
    date: 'Dec 2023',
    credentialId: 'AWS-123456',
    credentialUrl: '#',
    skills: ['Cloud Architecture', 'AWS', 'Infrastructure'],
    image: 'https://via.placeholder.com/300x200?text=AWS+Cert',
  },
  {
    id: 2,
    name: 'Full Stack Development Bootcamp',
    issuer: 'Upskill Academy',
    date: 'Aug 2023',
    credentialId: 'FULL-STACK-2023',
    credentialUrl: '#',
    skills: ['MERN', 'Full-Stack', 'Web Development'],
    image: 'https://via.placeholder.com/300x200?text=FullStack',
  },
  {
    id: 3,
    name: 'Machine Learning Specialization',
    issuer: 'Coursera - Andrew Ng',
    date: 'May 2023',
    credentialId: 'ML-2023-05',
    credentialUrl: '#',
    skills: ['Machine Learning', 'Deep Learning', 'Python'],
    image: 'https://via.placeholder.com/300x200?text=ML+Course',
  },
  {
    id: 4,
    name: 'Kubernetes Administrator',
    issuer: 'Linux Academy',
    date: 'Feb 2023',
    credentialId: 'K8S-ADMIN-2023',
    credentialUrl: '#',
    skills: ['Kubernetes', 'Docker', 'DevOps'],
    image: 'https://via.placeholder.com/300x200?text=K8s',
  },
  {
    id: 5,
    name: 'Advanced React Patterns',
    issuer: 'Frontend Masters',
    date: 'Nov 2022',
    credentialId: 'REACT-ADV-2022',
    credentialUrl: '#',
    skills: ['React', 'JavaScript', 'Performance'],
    image: 'https://via.placeholder.com/300x200?text=React',
  },
  {
    id: 6,
    name: 'Google Cloud Certification',
    issuer: 'Google Cloud',
    date: 'Aug 2022',
    credentialId: 'GCP-2022-08',
    credentialUrl: '#',
    skills: ['Cloud', 'GCP', 'Infrastructure'],
    image: 'https://via.placeholder.com/300x200?text=GCP',
  },
];

function CertificationCard({ cert, onSelect }: { cert: typeof certifications[0]; onSelect: () => void }) {
  return (
    <motion.div
      className="group card-glass-hover p-6 cursor-pointer h-full flex flex-col"
      onClick={onSelect}
      whileHover={{ y: -10 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      {/* Image */}
      <div className="relative h-40 rounded-xl overflow-hidden mb-4 bg-gradient-to-br from-aurora-blue/20 to-aurora-purple/20 flex-shrink-0">
        <motion.img
          src={cert.image}
          alt={cert.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Content */}
      <div className="flex-grow space-y-3">
        <div className="flex items-start gap-2">
          <Award className="w-5 h-5 text-neon-blue flex-shrink-0 mt-1" />
          <h3 className="font-semibold leading-tight group-hover:text-gradient transition-all">
            {cert.name}
          </h3>
        </div>

        <div>
          <p className="text-sm text-text-tertiary">{cert.issuer}</p>
          <p className="text-xs text-text-tertiary">{cert.date}</p>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-1">
          {cert.skills.map((skill, idx) => (
            <span
              key={idx}
              className="text-xs px-2 py-0.5 rounded-full glass-sm text-neon-blue border border-neon-blue/30"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* View Certificate */}
      <motion.a
        href={cert.credentialUrl}
        className="text-sm text-neon-blue hover:text-aurora-purple transition-colors flex items-center gap-2 mt-4 pt-4 border-t border-white/10"
        onClick={(e) => e.stopPropagation()}
        whileHover={{ x: 4 }}
      >
        <span>View Certificate</span>
        <ExternalLink className="w-3 h-3" />
      </motion.a>
    </motion.div>
  );
}

function CertificationModal({ cert, isOpen, onClose }: { cert: typeof certifications[0]; isOpen: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-dark-bg/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal */}
          <motion.div
            className="relative glass-dark max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-2xl p-8"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <motion.button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 glass hover:bg-white/20 rounded-lg transition-all"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <X className="w-5 h-5" />
            </motion.button>

            {/* Certificate Image */}
            <div className="h-96 rounded-xl overflow-hidden mb-8 bg-gradient-to-br from-aurora-blue/20 to-aurora-purple/20">
              <img
                src={cert.image}
                alt={cert.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Details */}
            <div className="space-y-6">
              <div>
                <h2 className="heading-2 mb-2">{cert.name}</h2>
                <p className="text-text-secondary">{cert.issuer}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="glass-sm p-4 rounded-lg">
                  <p className="text-xs text-text-tertiary mb-1">Issued Date</p>
                  <p className="font-semibold">{cert.date}</p>
                </div>
                <div className="glass-sm p-4 rounded-lg">
                  <p className="text-xs text-text-tertiary mb-1">Credential ID</p>
                  <p className="font-semibold text-sm">{cert.credentialId}</p>
                </div>
              </div>

              {/* Skills */}
              <div>
                <h3 className="font-semibold mb-3">Skills Gained</h3>
                <div className="flex flex-wrap gap-2">
                  {cert.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 text-sm rounded-full glass-sm border border-neon-blue/30 text-neon-blue"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <motion.a
                href={cert.credentialUrl}
                className="block btn-gradient w-full text-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Verify Certificate
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Certifications() {
  const [selectedCert, setSelectedCert] = useState<typeof certifications[0] | null>(null);

  return (
    <section id="certifications" className="relative section z-10">
      <div className="section-container">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="heading-2 text-gradient mb-4">Certifications</h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Professional certifications and online courses demonstrating continuous learning and expertise.
          </p>
        </motion.div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert) => (
            <CertificationCard
              key={cert.id}
              cert={cert}
              onSelect={() => setSelectedCert(cert)}
            />
          ))}
        </div>
      </div>

      {/* Certification Modal */}
      {selectedCert && (
        <CertificationModal
          cert={selectedCert}
          isOpen={!!selectedCert}
          onClose={() => setSelectedCert(null)}
        />
      )}
    </section>
  );
}
