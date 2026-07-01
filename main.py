from flask import request,jsonify
from config import app, db
from model import url_storage
import random
import string
import datetime

#Creating a url with the short_code (DONE)
@app.route('/create_url', methods=['POST'])
def create_url():
    try:
        long_url = request.form.get('url_long')
        #Generating a short_url
        length = 8
        random_code = ''.join(random.choices(string.ascii_letters + string.digits, k=length))
        #Storing the shortcode and longurl in the database
        x = datetime.datetime.now()
        new_url = url_storage(
            url=long_url,
            shortcode=random_code,
            createdAt=x,
            updatedAt=x,
            statistics = 0
        )
        db.session.add(new_url)
        db.session.commit()

        return jsonify(
            {
                'message': 'Successfully Created shortcode and stored in the database',
            }
            ), 201
    except Exception as e:
        return jsonify({'message': str(e)}), 400

@app.route('/retrieve/<shortcode>', methods=['GET'])
def retrieve_url(shortcode):
    retrieve_code = url_storage.query.filter_by(shortcode = shortcode).first()

    if not retrieve_code:
        return jsonify({'Message':'Not Found!'}),400
    retrieve_code.statistics += 1
    db.session.commit()
    return jsonify(
        {
        'message':'successfully found!',
        'original':retrieve_code.url,
        }
                    ),201

@app.route('/delete/<shortcode>',methods = ['DELETE'])
def delete_url(shortcode):
    retrieve_code = url_storage.query.filter_by(shortcode=shortcode).first()

    if not retrieve_code:
        return jsonify({'message':'Not Found!'}),404
    
    db.session.delete(retrieve_code)
    db.session.commit()
    return jsonify({'message':'Short URL has been deleted.'}),204

@app.route('/update/<shortcode>',methods = ['PUT'])
def update_url(shortcode):
    updated_url_ = request.form.get('updated_url')
    retrieve_code = url_storage.query.filter_by(shortcode=shortcode).first()

    if not retrieve_code:
        return jsonify({'message':'Not Found!'}),400
    
    retrieve_code.url = updated_url_
    retrieve_code.updatedAt = datetime.datetime.now()
    db.session.commit()
    return jsonify({'message':'Successfully updated'}),201

@app.route('/getallurl', methods = ['GET'])
def getall():
    all_url = url_storage.query.all()
    return jsonify([p.to_json() for p in all_url])

with app.app_context():
    db.create_all()

if __name__ == "__main__":
    port = 5000
    app.run(host="0.0.0.0",port=port)