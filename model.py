from config import db

class url_storage(db.Model):
    id = db.Column(db.Integer,primary_key = True)
    url = db.Column(db.String(150),unique = False, nullable = False)
    shortcode = db.Column(db.String(150), unique = True, nullable = True)
    createdAt = db.Column(db.String(150),unique=False, nullable= True)
    updatedAt = db.Column(db.String(150),unique=False,nullable=True)
    statistics = db.Column(db.Integer)

    def to_json(self):
        return {
            "id":self.id,
            "url":self.url,
            "shortcode":self.shortcode,
            "createdAt":self.createdAt,
            "updatedAt":self.updatedAt,
            "statistics":self.statistics
        }