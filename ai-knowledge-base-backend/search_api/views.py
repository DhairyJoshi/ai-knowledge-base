from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .services import AISearchService

class SearchView(APIView):
    def get(self, request):
        query = request.query_params.get('q', None)
        if not query:
            return Response({"error": "Query parameter 'q' is required"}, status=status.HTTP_400_BAD_REQUEST)

        service = AISearchService.get_instance()
        results = service.search(query)
        
        return Response({
            "query": query,
            "results": results
        })

from rest_framework.parsers import MultiPartParser, FormParser

class AddDocumentView(APIView):
    parser_classes = (MultiPartParser, FormParser)

    def post(self, request):
        file_obj = request.FILES.get('file')
        
        if not file_obj:
             return Response({"error": "File is required"}, status=status.HTTP_400_BAD_REQUEST)

        # Sanitize filename
        filename = file_obj.name.replace(' ', '_')
        
        try:
            content = file_obj.read().decode('utf-8')
        except UnicodeDecodeError:
             return Response({"error": "Invalid file encoding. Please upload a UTF-8 encoded text file."}, status=status.HTTP_400_BAD_REQUEST)

        service = AISearchService.get_instance()
        try:
            result = service.add_document(filename, content)
            return Response(result, status=status.HTTP_201_CREATED)
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)