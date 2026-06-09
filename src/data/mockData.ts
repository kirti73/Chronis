import type { Persona } from '../types';

export const mockPersonas: Persona[] = [
  {
    id: 'alex',
    name: 'Alex Mercer',
    role: 'Software Engineer (Remote)',
    avatar: '💻',
    description: 'Working late hours, experiencing erratic sleep and variable focus. Wears a smartwatch but occasionally forgets to charge it.',
    overallConfidence: 84,
    confidenceBreakdown: {
      sourceCompleteness: 81,
      sensorReliability: 92,
      dataRecency: 80
    },
    missingDataNotes: 'Garmin heart rate data was missing between 2:15 AM and 4:30 AM on Wednesday due to battery depletion. Sleep stage duration for this night was estimated using motion data and historical baseline averages.',
    metrics: [
      {
        type: 'sleep',
        label: 'Sleep Quality',
        value: '68',
        unit: '/100',
        change: '-5% vs last week',
        isPositive: false,
        status: 'warning',
        trendData: [74, 72, 65, 58, 70, 68, 62]
      },
      {
        type: 'focus',
        label: 'Cognitive Focus',
        value: '3.4',
        unit: 'hrs/day',
        change: '-18% vs last week',
        isPositive: false,
        status: 'warning',
        trendData: [4.2, 4.0, 3.8, 3.1, 3.5, 3.4, 3.0]
      },
      {
        type: 'activity',
        label: 'Active Minutes',
        value: '38',
        unit: 'min/day',
        change: '+12% vs last week',
        isPositive: true,
        status: 'good',
        trendData: [20, 25, 45, 30, 35, 40, 38]
      },
      {
        type: 'stress',
        label: 'Stress Index',
        value: '72',
        unit: '/100',
        change: '+15% vs last week',
        isPositive: false,
        status: 'critical',
        trendData: [60, 62, 75, 80, 68, 72, 74]
      }
    ],
    insights: [
      {
        id: 'alex-insight-1',
        title: 'Late-Night Screen Use Delays Deep Sleep',
        category: 'sleep',
        summary: 'Your deep sleep delayed by 38 mins on nights with >45 mins of screen time after 10:30 PM.',
        description: 'Analysis of your phone usage logs and Garmin sleep stages reveals a strong negative correlation between late-night phone activity and deep sleep. On nights where you active on devices past 10:30 PM, your body takes significantly longer to enter the restorative deep sleep phase, reducing your overall sleep recovery score.',
        confidence: 88,
        confidenceDetails: [
          'High correlation (r = -0.74) between phone screen time and deep sleep latency.',
          'Data aggregated over the last 14 days.',
          'Note: 1 night of partial sleep data was estimated due to device battery drainage.'
        ],
        evidenceTitle: 'Deep Sleep Latency vs. Late-Night Screen Time',
        evidenceLabelX: 'Screen Time after 10:30 PM (mins)',
        evidenceLabelY: 'Deep Sleep Latency (mins)',
        evidenceData: [
          { label: '0 min', primary: 20 },
          { label: '15 min', primary: 25 },
          { label: '30 min', primary: 32 },
          { label: '45 min', primary: 48 },
          { label: '60 min', primary: 58 },
          { label: '90 min', primary: 75 }
        ],
        missingDataDescription: 'On Wednesday night (June 3), your smartwatch battery depleted at 2:15 AM. Heart rate and heart rate variability (HRV) data were missing until you woke up. The model estimated your deep sleep onset using the accelerometer (motion sensor) and your historical average sleep cycle length.',
        marginOfError: '± 12 minutes'
      },
      {
        id: 'alex-insight-2',
        title: 'Sedentary Blocks Limit Midday Focus',
        category: 'focus',
        summary: 'Continuous desk work exceeding 3 hours reduces subsequent focus metrics by 24%.',
        description: 'Integration of your keystroke activity, tab switching, and Google Fit steps indicates that long stretches of uninterrupted screen time are followed by a drop in cognitive focus. Standing or walking for just 5 minutes after every 90 minutes of work helps maintain high attention levels.',
        confidence: 79,
        confidenceDetails: [
          'Based on keyboard/mouse focus metrics compared with daily steps.',
          'Consistent pattern observed across 6 weeks of weekday data.',
          'Missing step data from when phone was not on person is estimated.'
        ],
        evidenceTitle: 'Focus Score by Length of Sedentary Stretch',
        evidenceLabelX: 'Continuous Sedentary Time (hours)',
        evidenceLabelY: 'Focus Score (1-10)',
        evidenceData: [
          { label: '1.0 hr', primary: 8.5 },
          { label: '1.5 hr', primary: 8.2 },
          { label: '2.0 hr', primary: 7.8 },
          { label: '2.5 hr', primary: 6.5 },
          { label: '3.0 hr', primary: 5.2 },
          { label: '3.5 hr', primary: 4.1 }
        ],
        missingDataDescription: 'Steps are primarily gathered via phone accelerometer. If your phone is left on the desk when you walk, these steps are missing. The system uses background Bluetooth beacon proximity to detect if you left the desk, but exact step counts are estimated for 3 minor movement windows.',
        marginOfError: '± 8% focus rating accuracy'
      }
    ],
    timeline: [
      {
        id: 'alex-t1',
        date: 'Week of May 11',
        title: 'High Burnout Risk',
        description: 'Average sleep dropped to 5.8 hours per night. Work hours extended to 10 PM. Focus scores bottomed out at 2.1.',
        category: 'stress',
        impact: 'negative',
        highlight: false
      },
      {
        id: 'alex-t2',
        date: 'Week of May 18',
        title: 'Introduced 15-Min Morning Walks',
        description: 'Began walking briefly after waking up. Active minutes rose by 50%. Sleep latency improved slightly.',
        category: 'activity',
        impact: 'positive',
        highlight: false
      },
      {
        id: 'alex-t3',
        date: 'Week of May 25',
        title: 'Late Night Screen Habit Triggered',
        description: 'New project launch led to late night messaging. Sleep quality plunged to 60. Morning fatigue increased.',
        category: 'sleep',
        impact: 'negative',
        highlight: true
      },
      {
        id: 'alex-t4',
        date: 'Week of June 1',
        title: 'Deep Sleep Tracking Gap',
        description: 'Smartwatch charger failed, leading to 2 days of incomplete heart-rate metrics. System used motion fallback.',
        category: 'sleep',
        impact: 'neutral',
        highlight: false
      },
      {
        id: 'alex-t5',
        date: 'Week of June 8',
        title: 'Gradual Recovery Cycle',
        description: 'Screen time limits enforced after 10 PM. Sleep score rebounded from 62 to 68. Midday focus is improving.',
        category: 'focus',
        impact: 'positive',
        highlight: true
      }
    ]
  },
  {
    id: 'sarah',
    name: 'Sarah Chen',
    role: 'Management Consultant',
    avatar: '👔',
    description: 'Frequently travels across time zones. Wears an Apple Watch series 9 and Oura Ring Gen 3 consistently. Logs flight schedules.',
    overallConfidence: 91,
    confidenceBreakdown: {
      sourceCompleteness: 94,
      sensorReliability: 96,
      dataRecency: 83
    },
    missingDataNotes: 'Apple Watch was in Flight Mode for 8.5 hours during a London-New York flight on Thursday, June 4. Ambient light and motion sensors were utilized, but real-time cloud sync was delayed. Heart rate data had minor gaps due to sensor slippage while sleeping on the plane.',
    metrics: [
      {
        type: 'sleep',
        label: 'Sleep Quality',
        value: '74',
        unit: '/100',
        change: '+8% vs last week',
        isPositive: true,
        status: 'good',
        trendData: [62, 65, 78, 71, 75, 73, 74]
      },
      {
        type: 'focus',
        label: 'Cognitive Focus',
        value: '4.2',
        unit: 'hrs/day',
        change: '+10% vs last week',
        isPositive: true,
        status: 'good',
        trendData: [3.5, 3.9, 4.5, 4.0, 4.3, 4.2, 4.2]
      },
      {
        type: 'activity',
        label: 'Active Minutes',
        value: '22',
        unit: 'min/day',
        change: '-25% vs last week',
        isPositive: false,
        status: 'warning',
        trendData: [45, 38, 20, 15, 18, 25, 22]
      },
      {
        type: 'stress',
        label: 'Stress Index',
        value: '48',
        unit: '/100',
        change: '-12% vs last week',
        isPositive: true,
        status: 'good',
        trendData: [65, 60, 50, 55, 47, 49, 48]
      }
    ],
    insights: [
      {
        id: 'sarah-insight-1',
        title: 'Jet Lag Recovery Lagging',
        category: 'sleep',
        summary: 'Your circadian alignment takes 72 hours to stabilize after westbound transatlantic flights.',
        description: 'Data from your Oura Ring shows that your resting heart rate (RHR) remains elevated (average +6 bpm) and your HRV remains depressed (average -15ms) for 3 full days after crossing 5+ timezones. This suggests that while your sleep duration might be normal, your actual autonomic recovery is severely delayed.',
        confidence: 93,
        confidenceDetails: [
          'Calculated across 4 transatlantic flight events in the past 60 days.',
          'Corroborated by RHR, HRV, and sleep temperature deviation metrics.',
          'Strong statistical significance (p < 0.01).'
        ],
        evidenceTitle: 'RHR Elevation (BPM Above Baseline) by Day Post-Flight',
        evidenceLabelX: 'Days Post-Flight',
        evidenceLabelY: 'RHR Elevation (BPM)',
        evidenceData: [
          { label: 'Day 1', primary: 8 },
          { label: 'Day 2', primary: 6 },
          { label: 'Day 3', primary: 5 },
          { label: 'Day 4', primary: 2 },
          { label: 'Day 5', primary: 0 },
          { label: 'Day 6', primary: -1 }
        ],
        missingDataDescription: 'During flight transits, cellular sync is disabled. Additionally, due to normal movement during sleep on flights, the Oura ring reported "poor contact" for 45 minutes of the flight sleep period. The system backfilled this using a local linear interpolation for heart-rate and marked the sleep stage estimation during that 45-minute window as "low confidence".',
        marginOfError: '± 4% physiological variance'
      },
      {
        id: 'sarah-insight-2',
        title: 'Morning Natural Light Boosts Focus',
        category: 'focus',
        summary: 'Getting 15+ minutes of natural light before 9 AM increases afternoon focus by 30%.',
        description: 'By cross-referencing your Apple Watch ambient light sensor data with your rescueTime focus metrics, we detected a pattern: on days when you are exposed to >5000 lux of light before 9 AM, your cognitive focus in the 2 PM - 5 PM slump remains high. When you stay in dim hotel rooms, your focus drops significantly.',
        confidence: 85,
        confidenceDetails: [
          'Correlated with local weather data and latitude coordinates.',
          'Controlled for caffeine intake logged via health app.'
        ],
        evidenceTitle: 'Afternoon Focus Score vs. Early Morning Light Exposure',
        evidenceLabelX: 'Morning Light Duration (mins)',
        evidenceLabelY: 'Afternoon Focus Score (1-10)',
        evidenceData: [
          { label: '0 min', primary: 4.8 },
          { label: '5 min', primary: 5.2 },
          { label: '10 min', primary: 5.8 },
          { label: '15 min', primary: 7.2 },
          { label: '20 min', primary: 7.9 },
          { label: '30 min', primary: 8.1 }
        ],
        missingDataDescription: 'Ambient light sensor data is unavailable when the watch is covered by a long sleeve jacket. On three cloudy mornings, zero lux was registered although GPS showed outdoor walking. The model adjusted for these days by querying regional historical meteorological cloud indexes.',
        marginOfError: '± 1.2 points on Focus Scale'
      }
    ],
    timeline: [
      {
        id: 'sarah-t1',
        date: 'Week of May 11',
        title: 'New York Travel (Westbound)',
        description: 'Flew from London to NY. Sleep quality fell to 52 on night 1. Rebounded to 70 by night 4.',
        category: 'sleep',
        impact: 'negative',
        highlight: false
      },
      {
        id: 'sarah-t2',
        date: 'Week of May 18',
        title: 'Peak Work Performance',
        description: 'Stayed in NY. Followed a strict morning light routine. Focus averaged 5 hours daily, a monthly high.',
        category: 'focus',
        impact: 'positive',
        highlight: true
      },
      {
        id: 'sarah-t3',
        date: 'Week of May 25',
        title: 'London Return (Eastbound Jet Lag)',
        description: 'Flew back to London. Eastbound jet lag caused severe sleep fragmentation. RHR remained elevated for 4 days.',
        category: 'sleep',
        impact: 'negative',
        highlight: true
      },
      {
        id: 'sarah-t4',
        date: 'Week of June 1',
        title: 'Inactivity Spike',
        description: 'Spent long hours in meetings. Daily active minutes fell to an average of 18 mins. Stress rose by 10%.',
        category: 'activity',
        impact: 'negative',
        highlight: false
      },
      {
        id: 'sarah-t5',
        date: 'Week of June 8',
        title: 'Stabilizing Rhythm',
        description: 'Resumed light workouts. Travel-free week allowed circadian rhythm to realign. Sleep quality restored to 74.',
        category: 'sleep',
        impact: 'positive',
        highlight: false
      }
    ]
  },
  {
    id: 'marcus',
    name: 'Marcus Aurelius',
    role: 'Elite Marathon Runner',
    avatar: '🏃‍♂️',
    description: 'Extremely consistent tracking. Synchronizes WHOOP 4.0 strap, Garmin Forerunner, and Cronometer nutrition. 99% data integrity.',
    overallConfidence: 98,
    confidenceBreakdown: {
      sourceCompleteness: 99,
      sensorReliability: 98,
      dataRecency: 97
    },
    missingDataNotes: 'No major data gaps. Minor sensor noise detected on Friday, June 5 during high-intensity track intervals due to rapid wrist acceleration. The system automatically cleaned the data utilizing a Kalman filter smoothing algorithm.',
    metrics: [
      {
        type: 'sleep',
        label: 'Sleep Quality',
        value: '91',
        unit: '/100',
        change: '+2% vs last week',
        isPositive: true,
        status: 'good',
        trendData: [88, 92, 90, 89, 93, 91, 91]
      },
      {
        type: 'focus',
        label: 'Cognitive Focus',
        value: '4.8',
        unit: 'hrs/day',
        change: '+5% vs last week',
        isPositive: true,
        status: 'good',
        trendData: [4.5, 4.6, 4.4, 4.9, 4.8, 4.7, 4.8]
      },
      {
        type: 'activity',
        label: 'Active Minutes',
        value: '115',
        unit: 'min/day',
        change: '+8% vs last week',
        isPositive: true,
        status: 'good',
        trendData: [90, 120, 110, 130, 95, 125, 115]
      },
      {
        type: 'stress',
        label: 'Stress Index',
        value: '22',
        unit: '/100',
        change: '-10% vs last week',
        isPositive: true,
        status: 'good',
        trendData: [26, 25, 23, 24, 21, 22, 22]
      }
    ],
    insights: [
      {
        id: 'marcus-insight-1',
        title: 'Alcohol Destroys REM Sleep',
        category: 'sleep',
        summary: 'Having 2+ alcoholic beverages in the evening decreases your REM sleep by 42%.',
        description: 'By linking your WHOOP sleep stage metrics with manual dietary logs in Cronometer, the Chronis engine identified that alcohol consumption dramatically disrupts your sleep architecture. On evenings with alcohol logged, your body skips the first two REM cycles, leading to poor cognitive restoration and high morning resting heart rate.',
        confidence: 97,
        confidenceDetails: [
          'Correlated across 12 logged alcohol events over 90 days.',
          'Sleep stage staging confirmed via WHOOP and Garmin multisport sleep records.',
          'Extremely high confidence due to dual-sensor confirmation.'
        ],
        evidenceTitle: 'REM Sleep Duration (mins) vs. Alcohol Units Consumed',
        evidenceLabelX: 'Alcohol Units (Standard Drinks)',
        evidenceLabelY: 'REM Sleep Duration (mins)',
        evidenceData: [
          { label: '0 Units', primary: 110 },
          { label: '0.5 Units', primary: 105 },
          { label: '1.0 Unit', primary: 95 },
          { label: '2.0 Units', primary: 64 },
          { label: '3.0 Units', primary: 45 },
          { label: '4.0+ Units', primary: 35 }
        ],
        missingDataDescription: 'No data is missing for this insight. All WHOOP and Garmin metrics are 100% complete for the periods analyzed.',
        marginOfError: '± 3 minutes'
      },
      {
        id: 'marcus-insight-2',
        title: 'High Training Strain Lowers Executive Function',
        category: 'focus',
        summary: 'Days with training strain above 18.0 show a 15% reduction in deep-focus capabilities.',
        description: 'Your physical exertion is exceptional, but extremely high training loads (such as long tempo runs) induce systemic central nervous system fatigue. On days when your cardiac load exceeds 18.0, your cognitive task-switching frequency increases and deep-focus block duration decreases.',
        confidence: 92,
        confidenceDetails: [
          'Based on 3 months of Garmin training load data paired with digital focus tracking.',
          'Accounts for hydration and caloric intake.'
        ],
        evidenceTitle: 'Uninterrupted Focus (mins) vs. Cardiovascular Strain Score',
        evidenceLabelX: 'Daily Cardiovascular Strain (WHOOP Score)',
        evidenceLabelY: 'Average Focus Block (mins)',
        evidenceData: [
          { label: '8-10 (Rest)', primary: 50 },
          { label: '10-12 (Light)', primary: 48 },
          { label: '12-14 (Moderate)', primary: 46 },
          { label: '14-16 (Heavy)', primary: 41 },
          { label: '16-18 (Very Heavy)', primary: 35 },
          { label: '18-21 (Extreme)', primary: 28 }
        ],
        missingDataDescription: 'On Friday, June 5, high-frequency wrist movements during a track workout caused brief heart rate anomalies (spikes to 210 bpm). The model recognized these as motion artifacts, filtered out the noisy 4-minute segment, and interpolated the heart rate curve based on adjacent running cadence.',
        marginOfError: '± 5% focus metric variance'
      }
    ],
    timeline: [
      {
        id: 'marcus-t1',
        date: 'Week of May 11',
        title: 'Base Building Peak',
        description: 'Reached 70 miles of weekly running. Active minutes average 110/day. Sleep quality remained excellent (90).',
        category: 'activity',
        impact: 'positive',
        highlight: false
      },
      {
        id: 'marcus-t2',
        date: 'Week of May 18',
        title: 'Social Event (Alcohol Impact)',
        description: 'Attended a wedding. Logged 3 drinks. Sleep recovery score hit a record low of 40%. REM sleep reduced.',
        category: 'sleep',
        impact: 'negative',
        highlight: true
      },
      {
        id: 'marcus-t3',
        date: 'Week of May 25',
        title: 'Taper Week Initiated',
        description: 'Reduced weekly mileage by 30%. Stress indices dropped to an all-time low of 18. Focus capacity peaked.',
        category: 'stress',
        impact: 'positive',
        highlight: false
      },
      {
        id: 'marcus-t4',
        date: 'Week of June 1',
        title: 'Marathon Race Day',
        description: 'Completed the marathon in 2h 45m. Workout strain hit 20.8. Heavy physical exhaustion noticed. Sleep time increased.',
        category: 'activity',
        impact: 'positive',
        highlight: true
      },
      {
        id: 'marcus-t5',
        date: 'Week of June 8',
        title: 'Active Recovery Phase',
        description: 'Focusing on rest and hydration. Deep sleep is averaging 2.5 hours per night. Cardiovascular recovery is optimal.',
        category: 'sleep',
        impact: 'positive',
        highlight: false
      }
    ]
  }
];
