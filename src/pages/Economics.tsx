import { motion } from 'motion/react'
import { TrendingUp, PieChart, BarChart3 } from 'lucide-react'

const stats = [
  { label: 'Total Value Locked', value: '$420.69M', icon: TrendingUp },
  { label: 'RIVR Staked', value: '64.2%', icon: PieChart },
  { label: 'Avg. APY', value: '12.4%', icon: BarChart3 },
]

const Economics = () => {
  return (
    <div className="w-full flex flex-col items-center pt-24 px-6 max-w-6xl mx-auto">
      <motion.h1 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl lg:text-6xl font-normal text-[#5E6470] mb-4 tracking-tight text-center"
      >
        Protocol Economics
      </motion.h1>
      <motion.p 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.2 }}
        className="text-lg text-[#5E6470] opacity-80 mb-16 text-center max-w-2xl"
      >
        Transparent metrics driving the RIVR token economy. Sustainable yields powered by real protocol revenue.
      </motion.p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mb-12">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.3 + (i * 0.1) }}
            className="bg-white/40 backdrop-blur-xl border border-white/20 p-8 rounded-[2rem] flex flex-col items-center justify-center gap-2 text-center"
          >
            <s.icon className="w-8 h-8 text-[rgba(30,50,90,0.5)] mb-2" />
            <span className="text-4xl font-normal text-[rgba(30,50,90,0.9)] tracking-tight">{s.value}</span>
            <span className="text-sm font-normal text-[rgba(30,50,90,0.6)] uppercase tracking-wider">{s.label}</span>
          </motion.div>
        ))}
      </div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }}
        className="w-full h-64 bg-white/30 backdrop-blur-md border border-white/20 rounded-[2rem] flex items-center justify-center"
      >
        <span className="text-[rgba(30,50,90,0.4)]">Yield Chart Visualization Placeholder</span>
      </motion.div>
    </div>
  )
}

export default Economics
