# operate_game.py
from flask import current_app

from tank.app_data.data_controller import DataController
from tank.app_auth.auth_controller import AuthController
from tank.app_docs.docs_controller import DocsController
from tank.app_blueprint.blueprint_controller import BlueprintController


class WeatherOnboardings:
    def __init__(self):
        self.DAC = DataController()
        self.AUC = AuthController()
        self.DCC = DocsController()
        self.BPC = BlueprintController()
        self.bridge = {}
    
    
    def create_tool(self,portfolio,tool,handle):

        #1. Create the Tool blueprints (if they don't exist)
        #2. Create the tool entity
                
        action = 'create_tool'
        current_app.logger.debug('Installing default tool in portfolio')
        
        kwargs = {}
        kwargs['name'] = tool
        kwargs['handle'] = handle
        kwargs['portfolio_id'] = portfolio #This is the portfolio_id
        response = self.AUC.create_entity('tool',**kwargs)
        self.bridge['tool_id'] = response['document']['_id']

        if not response['success']:
            return{
                'success':False,
                'action':action,
                'message':'Could not install tool',
                'input':kwargs,
                'output':response
                }
        else:
            return{
                'success':True,
                'action':action,
                'message':'Tool installed',
                'input':kwargs,
                'output':response
                }

    def refresh_tree(self):
        
        action = "refresh_tree"
        
        response = self.AUC.refresh_tree()
        
        if not response['success']:
            return{
                'success':False,
                'action':action,
                'message':'Tree could not be generated',
                'input':[],
                'output':response
                }
        else:
            return{
                'success':True,
                'action':action,
                'message':'The tree has been generated',
                'input':[],
                'output':response
                }


    def run(self, payload):
        results = []


        existing_portfolio = None
        # Check if portfolio, team, org exist in the request
        if 'portfolio' in payload:
            if payload['portfolio'] != '':
                existing_portfolio = str(payload['portfolio']) 
                
          
          
        # Step 1: Create a new portfolio
        # OUTPUT: self.bridge['portfolio_id']
        if not existing_portfolio:
            #response_1 = self.create_portfolio('Ideas')
            #results.append(response_1)
            #if not response_1['success']: return {'success':False,'output':'No portfolio selected'}
            return {'success':False,'output':'No portfolio selected'}
        #else:
        #    self.bridge['portfolio_id'] = payload['portfolio']

        response_5 = self.create_tool(existing_portfolio,'Weather','weather')
        results.append(response_5)
        if not response_5['success']: return {'success':False,'output':results}

        # Step 2: Refresh the tree
        response_11 = self.refresh_tree()
        results.append(response_11)
        if not response_11['success']: return {'success':False,'output':results}
        
          
        #All went well, report back
        return {'success':True,'message':'run completed','input':payload,'output':results}



        pass




