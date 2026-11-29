const c = require('../../../controllers/residentController')
module.exports = (router, staff) => {
router.get('/:id', staff, c.get)
router.post('/:id/records', staff, c.addRecord)
router.put('/:id/records/:recordId', staff, c.updateRecord)
router.post('/:id/children/:childId/records', staff, c.addRecord)
router.put('/:id/children/:childId/records/:recordId', staff, c.updateRecord)
}
