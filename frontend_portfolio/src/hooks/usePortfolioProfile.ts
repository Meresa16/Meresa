import { useEffect, useState } from 'react';
import { portfolioApi, PortfolioRecord } from '../lib/portfolio-api';

export function usePortfolioProfile() {
  const [profile,setProfile] = useState<PortfolioRecord | null>(null);
  useEffect(() => {
    if (!portfolioApi.configured) return;
    let active = true;
    portfolioApi.publicList('profile')
      .then(records => { if(active) setProfile(records[0] || null); })
      .catch(() => { if(active) setProfile(null); });
    return () => { active = false; };
  },[]);
  return profile;
}
