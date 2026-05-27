import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import dayjs from '../../../core/lib/dayjs';

export interface SmartCare {
  id: string;
  title: string;
  description: string;
  createdAt: number; // epoch ms
}

interface SmartCareState {
  items: SmartCare[];
  counter: number;
}

const initialState: SmartCareState = {
  counter: 5,
  items: [
    {
      id: 'SC-0005',
      title: 'Broken air conditioner in meeting room B',
      description:
        'The AC unit in meeting room B has stopped working. The room gets very hot during afternoon sessions, making it uncomfortable for long meetings.',
      createdAt: dayjs('2026-05-27T09:15:00').valueOf(),
    },
    {
      id: 'SC-0004',
      title: 'Projector bulb needs replacement',
      description:
        'The projector in conference room A has a dim display. The bulb is likely at end of life and needs to be replaced before the next all-hands presentation.',
      createdAt: dayjs('2026-05-26T14:30:00').valueOf(),
    },
    {
      id: 'SC-0003',
      title: 'Wi-Fi dead zone near 3rd floor pantry',
      description:
        'Employees sitting near the 3rd floor pantry area experience very poor Wi-Fi signal. A repeater or access point installation would resolve the issue.',
      createdAt: dayjs('2026-05-25T11:00:00').valueOf(),
    },
    {
      id: 'SC-0002',
      title: 'Leaking water dispenser on 2nd floor',
      description:
        'The hot/cold water dispenser near the 2nd floor elevator has been dripping water onto the floor since Monday. This is a slip hazard and needs urgent attention.',
      createdAt: dayjs('2026-05-24T08:45:00').valueOf(),
    },
    {
      id: 'SC-0001',
      title: 'Request additional monitors for dev team',
      description:
        'Three developers on the backend team are currently working with a single monitor. Providing a second monitor per person would significantly improve their productivity.',
      createdAt: dayjs('2026-05-23T10:00:00').valueOf(),
    },
  ],
};

const smartCareSlice = createSlice({
  name: 'smartCare',
  initialState,
  reducers: {
    addRequest: {
      reducer: (
        state,
        action: PayloadAction<{
          title: string;
          description: string;
          createdAt: number;
        }>,
      ) => {
        state.counter += 1;
        const id = `SC-${String(state.counter).padStart(4, '0')}`;
        state.items.unshift({
          id,
          title: action.payload.title.trim(),
          description: action.payload.description.trim(),
          createdAt: action.payload.createdAt,
        });
      },
      prepare: (data: { title: string; description: string }) => ({
        payload: { ...data, createdAt: dayjs().valueOf() },
      }),
    },
  },
});

export const { addRequest } = smartCareSlice.actions;
export default smartCareSlice.reducer;
