'use client'

import { motion } from 'framer-motion'
import { 
  Award, 
  Users, 
  Factory, 
  Target, 
  Globe, 
  Heart 
} from 'lucide-react'

const AboutPage = () => {
  const milestones = [
    {
      year: '1983',
      title: 'Foundation',
      description: 'National Labels was established with a vision to deliver quality without compromise in metal design and manufacturing.'
    },
    {
      year: '1990',
      title: 'First Major Contract',
      description: 'Secured our first major industrial contract, establishing ourselves as a trusted partner in the manufacturing sector.'
    },
    {
      year: '2000',
      title: 'Technology Upgrade',
      description: 'Invested in advanced CNC machinery and laser cutting technology to enhance precision and quality.'
    },
    {
      year: '2010',
      title: 'National Expansion',
      description: 'Expanded operations nationwide, serving clients across India with our premium metal solutions.'
    },
    {
      year: '2020',
      title: 'Digital Transformation',
      description: 'Launched our e-commerce platform to serve customers better in the digital age.'
    },
    {
      year: '2024',
      title: '40+ Years of Excellence',
      description: 'Celebrating over four decades of unwavering commitment to quality and customer satisfaction.'
    }
  ]

  const values = [
    {
      icon: Award,
      title: 'Quality First',
      description: 'We never compromise on quality, ensuring every product meets our high standards.'
    },
    {
      icon: Users,
      title: 'Customer Focus',
      description: 'Our customers are at the heart of everything we do, driving our innovation and service.'
    },
    {
      icon: Factory,
      title: 'Craftsmanship',
      description: 'Combining traditional skills with modern technology to create exceptional products.'
    },
    {
      icon: Target,
      title: 'Precision',
      description: 'Attention to detail in every aspect of our manufacturing process.'
    },
    {
      icon: Globe,
      title: 'Innovation',
      description: 'Continuously evolving our processes and products to meet changing market needs.'
    },
    {
      icon: Heart,
      title: 'Integrity',
      description: 'Building lasting relationships through honest, transparent business practices.'
    }
  ]

  const team = [
    {
      name: 'Rajesh Kumar',
      position: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
      description: 'With over 40 years of experience in metal manufacturing, Rajesh leads our company with vision and expertise.'
    },
    {
      name: 'Priya Sharma',
      position: 'Head of Operations',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face',
      description: 'Ensuring smooth operations and maintaining our high quality standards across all processes.'
    },
    {
      name: 'Amit Patel',
      position: 'Technical Director',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
      description: 'Leading our technical innovations and maintaining cutting-edge manufacturing capabilities.'
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-metallic-50 via-white to-brass-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-display font-bold text-metallic-900 mb-6">
              Our Story
            </h1>
            <p className="text-xl text-metallic-600 mb-8 leading-relaxed">
              For over four decades, National Labels has been at the forefront of metal design and manufacturing, 
              delivering exceptional quality and craftsmanship to clients across India.
            </p>
            <div className="flex items-center justify-center space-x-8 text-center">
              <div>
                <div className="text-3xl font-bold text-primary-600">40+</div>
                <div className="text-metallic-600">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary-600">10K+</div>
                <div className="text-metallic-600">Happy Customers</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary-600">50K+</div>
                <div className="text-metallic-600">Products Delivered</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold text-metallic-900 mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-metallic-600 mb-6 leading-relaxed">
                To be India&apos;s leading manufacturer of premium metal designs, industrial labels, and customized solutions, 
                delivering exceptional quality and innovative designs that exceed customer expectations.
              </p>
              <p className="text-lg text-metallic-600 leading-relaxed">
                We strive to maintain the highest standards of craftsmanship while embracing modern technology 
                to create products that stand the test of time.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-gradient-to-br from-primary-600 to-brass-600 rounded-2xl p-8 text-white"
            >
              <h3 className="text-2xl font-display font-bold mb-4">Our Vision</h3>
              <p className="text-lg leading-relaxed">
                To become the most trusted name in metal manufacturing, known for innovation, quality, 
                and customer satisfaction across the globe.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-metallic-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-metallic-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-metallic-600 max-w-2xl mx-auto">
              These principles guide everything we do and have been the foundation of our success for over 40 years.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-brass-100 rounded-xl flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-display font-semibold text-metallic-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-metallic-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-metallic-900 mb-4">
              Our Journey
            </h2>
            <p className="text-lg text-metallic-600 max-w-2xl mx-auto">
              Four decades of growth, innovation, and unwavering commitment to excellence.
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary-600 to-brass-600"></div>

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`flex items-center ${
                    index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  }`}
                >
                  {/* Content */}
                  <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="bg-white p-6 rounded-xl shadow-lg border border-metallic-200">
                      <div className="text-2xl font-bold text-primary-600 mb-2">
                        {milestone.year}
                      </div>
                      <h3 className="text-xl font-display font-semibold text-metallic-900 mb-2">
                        {milestone.title}
                      </h3>
                      <p className="text-metallic-600">
                        {milestone.description}
                      </p>
                    </div>
                  </div>

                  {/* Timeline Dot */}
                  <div className="w-4 h-4 bg-primary-600 rounded-full border-4 border-white shadow-lg z-10"></div>

                  {/* Empty Space */}
                  <div className="w-5/12"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-metallic-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-metallic-900 mb-4">
              Meet Our Leadership
            </h2>
            <p className="text-lg text-metallic-600 max-w-2xl mx-auto">
              Experienced professionals dedicated to maintaining our legacy of quality and innovation.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-display font-semibold text-metallic-900 mb-2">
                  {member.name}
                </h3>
                <p className="text-primary-600 font-medium mb-3">
                  {member.position}
                </p>
                <p className="text-metallic-600 text-sm leading-relaxed">
                  {member.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-brass-600 text-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
              Ready to Work With Us?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied customers who trust National Labels for their metal design needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/products" className="btn-primary bg-white text-primary-600 hover:bg-metallic-100">
                Browse Products
              </a>
              <a href="/contact" className="btn-outline border-white text-white hover:bg-white hover:text-primary-600">
                Get in Touch
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage
