import { motion } from 'framer-motion'
import { PlatformFlowProps } from './types'

const PlatformFlow: React.FC<PlatformFlowProps> = ({ steps, foundations }) => (
  <div className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 shadow-2xl">
    <ol>
      {steps.map((step, i) => (
        <motion.li
          key={step.title}
          className="relative flex gap-5 pb-6 last:pb-0"
          initial={{ opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08 }}
        >
          {i < steps.length - 1 && (
            <span className="absolute left-[15px] top-8 bottom-0 w-px bg-[#00E9C5]/30" />
          )}
          <span className="flex-shrink-0 w-8 h-8 rounded-full border border-[#00E9C5]/60 text-[#00E9C5] font-mono text-xs flex items-center justify-center">
            {i + 1}
          </span>
          <div>
            <h3 className="text-white font-semibold leading-8">{step.title}</h3>
            <p className="text-white/60 text-sm">{step.detail}</p>
          </div>
        </motion.li>
      ))}
    </ol>
    <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-2">
      {foundations.map(name => (
        <span
          key={name}
          className="text-center text-xs font-mono text-white/70 bg-[#653490]/40 rounded-md py-2 px-1"
        >
          {name}
        </span>
      ))}
    </div>
  </div>
)

export default PlatformFlow
