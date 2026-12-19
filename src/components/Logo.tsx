import logo from '../assets/logo.png'

type LogoProps = {
  alt: string
  className?: string
}

export function Logo({ alt, className }: LogoProps) {
  return <img src={logo} alt={alt} className={className} />
}
