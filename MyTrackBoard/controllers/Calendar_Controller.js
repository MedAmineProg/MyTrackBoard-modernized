const Event = require("../models/Calendar_Model")
const router = require("express").Router()
const moment = require("moment")
const validate = require("../middlewares/validate")
const { calendarSchema } = require("../validators/schemas")

router.post("/create", validate(calendarSchema), async (req, res, next) => {
  try {
    const event = new Event(req.body)
    await event.save()
    res.sendStatus(201)
  } catch (err) {
    next(err)
  }
})

router.get("/getdate", async (req, res, next) => {
  try {
    const events = await Event.find({
      start: { $gte: moment(req.query.start).toDate() },
      end: { $lte: moment(req.query.end).toDate() },
    })
    res.send(events)
  } catch (err) {
    next(err)
  }
})

// Was broken: `Event(req.params.id)` then `even.findByIdAndDelete()` on a route
// with no :id param. Delete by id supplied as a query param.
router.delete("/deletedate/:id", async (req, res, next) => {
  try {
    await Event.findByIdAndDelete(req.params.id)
    res.sendStatus(200)
  } catch (err) {
    next(err)
  }
})

module.exports = router;
