import { motion } from 'motion/react'
import { Vote, Users, Scale } from 'lucide-react'

const proposals = [
  { id: 'RIVR-14', title: 'Adjust collateral ratio for ETH Vaults', status: 'Active' },
  { id: 'RIVR-13', title: 'Add wstETH to fluid streams', status: 'Passed' },
  { id: 'RIVR-12', title: 'Q3 Treasury Allocation', status: 'Passed' },
]

const Governance = () => {
  return (
    <div className="w-full flex flex-col items-center pt-24 px-6 max-w-5xl mx-auto">
      <motion.h1 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl lg:text-6xl font-normal text-[#5E6470] mb-4 tracking-tight text-center"
      >
        DAO Governance
      </motion.h1>
      <motion.p 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.2 }}
        className="text-lg text-[#5E6470] opacity-80 mb-16 text-center max-w-2xl"
      >
        Shape the future of RIVR. Propose, debate, and vote on protocol upgrades using your staked governance power.
      </motion.p>

      <div className="flex gap-4 mb-12 w-full justify-center">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }} className="bg-white/40 px-6 py-3 rounded-full flex items-center gap-2 border border-white/20">
          <Users className="w-4 h-4 text-[rgba(30,50,90,0.7)]" />
          <span className="text-[rgba(30,50,90,0.9)] font-normal">1.2K Delegates</span>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 }} className="bg-white/40 px-6 py-3 rounded-full flex items-center gap-2 border border-white/20">
          <Scale className="w-4 h-4 text-[rgba(30,50,90,0.7)]" />
          <span className="text-[rgba(30,50,90,0.9)] font-normal">14M Voting Power</span>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }}
        className="w-full flex flex-col gap-4"
      >
        <h3 className="text-xl font-normal text-[rgba(30,50,90,0.9)] mb-2 px-2">Recent Proposals</h3>
        {proposals.map((prop) => (
          <div key={prop.id} className="bg-white/30 backdrop-blur-xl border border-white/20 p-6 rounded-[1.5rem] flex items-center justify-between hover:bg-white/50 transition-colors cursor-pointer group">
            <div className="flex items-center gap-4">
              <div className="bg-[rgba(30,50,90,0.05)] p-3 rounded-full">
                <Vote className="w-5 h-5 text-[rgba(30,50,90,0.8)]" />
              </div>
              <div>
                <p className="text-sm text-[rgba(30,50,90,0.5)] font-mono">{prop.id}</p>
                <h4 className="text-lg font-normal text-[rgba(30,50,90,0.9)] group-hover:text-black transition-colors">{prop.title}</h4>
              </div>
            </div>
            <span className={`px-4 py-1.5 rounded-full text-sm font-normal ${prop.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-600'}`}>
              {prop.status}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  )
}

export default Governance
