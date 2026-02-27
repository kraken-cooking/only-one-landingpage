import type { IconType } from 'react-icons'
import {
  FiZap,
  FiLayers,
  FiCode,
  FiImage,
  FiDownload,
  FiUser,
  FiCamera,
  FiCpu,
  FiShield,
} from 'react-icons/fi'
import { MdOutlineAutoFixHigh } from 'react-icons/md'

export const NAV_ICONS: Record<string, IconType> = {
  FiImage,
  FiCamera,
  MdOutlineAutoFixHigh,
}

export const FEATURE_ICONS: Record<string, IconType> = {
  FiZap,
  FiLayers,
  FiCode,
  FiImage,
  FiDownload,
  FiUser,
  FiCamera,
  FiCpu,
  FiShield,
  MdOutlineAutoFixHigh,
}

export function getFeatureIcon(name: string): IconType | null {
  return FEATURE_ICONS[name] ?? null
}

export function getNavIcon(name: string): IconType | null {
  return NAV_ICONS[name] ?? null
}
