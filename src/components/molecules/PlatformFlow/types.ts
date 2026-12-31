export interface FlowStep {
  title: string
  detail: string
}

export interface PlatformFlowProps {
  steps: FlowStep[]
  foundations: string[]
}
