import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      required: true,
      enum: ['CTA_CLICK', 'PAGE_VISIT', 'FORM_SUBMIT', 'OTHER'],
    },
    page: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Event = mongoose.model('Event', eventSchema);

export default Event;
